# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript and enable type-aware lint rules. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

<br><br>

# nesse capítulo o objetivo é evitar renderização descenessária

## 1 - a primeira estratégia sem usar biblioteca nenhuma, podemos usar o hook do useref, ou seja atrelar cada input cada item a uma referencia e não ao onchange como estava no arquivo inicial. Não estamos usando a técnica controled que é toda vez que disparamos o onChange pegamos o valor e salvamos no useState. Agora estamos usando a técnica de referencia que é chamada de uncontroled, não é controlado toda vez que você digita ele não atrelamos uma referencia e quando quisermos acessar o valor acessamos a referencia.currnt.valu

## 2 - 