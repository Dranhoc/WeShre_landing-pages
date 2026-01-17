# WeShre — Landing Pages Monorepo

This repository contains the different **WeShre SRL landing websites**, grouped into a single **Turbo-powered monorepo**.

All projects are currently **static front-end applications** and are deployed via **GitHub Pages**, allowing:
- low infrastructure costs
- fast and simple deployments
- easy maintenance while the products evolve

---

## 🧩 Included applications

- **WeShre** — Application landing website  
- **WeShre Studio** — Studio and services website  

Each application lives as an **independent app** inside the monorepo.

---

## 🏗 Monorepo architecture

This repository is built using a **Turbo Monorepo** architecture.

Each landing page:
- is an autonomous app
- has its own dependencies
- can use its own framework or language if needed

> ⚠️ From a product perspective, mixing stacks is usually discouraged.  
> From a **technical perspective**, this monorepo fully supports it.

### Recommended stack
For consistency and collaboration, the recommended stack is:

- TypeScript
- React
- TailwindCSS
- SCSS

- Swiper
- I18n
- Turbo
- ESlint
- Vite

However, other frameworks (e.g. Vue) are supported when justified.

---

## 📦 Package manager

**Yarn is mandatory** for this repository.

Using another package manager may cause dependency resolution issues across the monorepo.

---

## 📁 Repository structure

```txt
/
├── apps/
│   ├── weshre/           # WeShre landing website
│   └── studio/           # WeShre Studio website
├── packages/
├── turbo.json
└── README.md
