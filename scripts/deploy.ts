import path from 'path';
import fs from 'fs-extra';
import { execSync } from 'child_process';
import ghpages from 'gh-pages';

const appsDir = path.resolve('apps');
const apps = fs.readdirSync(appsDir).filter((name) => {
  const appPath = path.join(appsDir, name);
  return fs.statSync(appPath).isDirectory() &&
         fs.existsSync(path.join(appPath, 'package.json'));
});
const distRoot = path.resolve('.gh-pages');

const appFilter = process.argv[2];
const selectedApps = appFilter ? [appFilter] : apps;

async function buildApp(app: string) {
  console.log(`🚧 Building ${app}...`);
  execSync(`turbo run build --filter=${app}`, {
    stdio: 'inherit',
    env: {
      ...process.env,
      REPO_NAME: 'landing-pages',
      APP_NAME: app,
    },
  });
  
}

async function copyDist(app: string) {
  const source = path.resolve(`apps/${app}/dist`);
  const dest = path.join(distRoot, app);

  if (!fs.existsSync(source)) {
    throw new Error(`❌ Build not found for ${app}`);
  }

  await fs.ensureDir(dest);
  await fs.copy(source, dest);
  console.log(`📁 Copied dist for ${app} to ${dest}`);
}

async function add404Redirects() {
  console.log('🚧 Adding 404.html file');
  fs.copyFileSync(path.join(appsDir, 'weshre', 'dist', '404.html'), path.join(distRoot, '404.html'));
}

async function deployToGitHubPages() {
  console.log('🚀 Deploying to GitHub Pages...');

  ghpages.publish(
    distRoot,
    {
      branch: 'gh-pages',
      message: 'Deploy from turbo monorepo',
      dotfiles: true,
    },
    (err) => {
      if (err) {
        console.error('❌ Deployment failed:', err);
        process.exit(1);
      } else {
        console.log('✅ Successfully deployed to GitHub Pages!');
      }
    }
  );
}

async function main() {
  await fs.remove(distRoot);
  await fs.ensureDir(distRoot);
  for (const app of selectedApps) {
    await buildApp(app);
    await copyDist(app);
  }
  await add404Redirects();
  await deployToGitHubPages();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
