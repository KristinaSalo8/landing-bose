# Bose: адаптивний лендінг на Vite, Pug і SCSS (BEM + @layer)

Варіант 3: **Bose**, методологія **BEM + каскадні шари `@layer`**)

- **Макет:** https://www.figma.com/design/xIVUXiPZ3hdpEFiIC0qbTL/BOSE-New-Version?node-id=6703-88&p=f&t=3dAVNmpnh6TFoOGt-0
- **Демо:** https://kristinasalo8.github.io/landing-bose/

## Вимоги до середовища

- Node.js 22 і npm

## Команди

```bash
npm install        # встановити залежності
npm run dev        # сервер розробки (http://localhost:5173/)
npm run build      # продакшн-збірка в папку dist
npm run preview    # локальний перегляд зібраного сайту
npm run images     # згенерувати AVIF, WebP і JPEG з src/assets/images-src
npm run format     # відформатувати код Prettier
npm run lint       # Stylelint (SCSS) + Prettier --check
```

Хуки Git (husky + lint-staged) встановлюються автоматично після `npm install`.

## БЕМ-блоки

| Блок                          | Примітки                                                             |
| ----------------------------- | -------------------------------------------------------------------- |
| `l-grid` (layout)             | модульна сітка 2/6/12 колонок                                        |
| `l-header` (layout)           | `--overlay`: шапка поверх hero                                       |
| `l-section` (layout)          | `--after-hero`: менший відступ після hero на мобільному              |
| `logo`                        | SVG-логотип                                                          |
| `icon`                        | `--phone`, `--close`, `--waves` (інлайн SVG, `currentColor`)         |
| `phone`                       | номер з'являється при hover і фокусі                                 |
| `burger`                      | hover змінює довжину рисок бургера                                   |
| `close`                       | закриття меню                                                        |
| `menu`                        | оверлей, відкривається через `:target`                               |
| `hero`                        | повноширинне фото                                                    |
| `section-title`               | `--left` для «Why buy direct»                                        |
| `product-card`                | одна картка для трьох товарів                                        |
| `recommended`                 | розміщує картки по колонках                                          |
| `category`                    | `__media--wide` і `__media--narrow`                                  |
| `browse`                      | секція категорій                                                     |
| `benefits`                    | «Why buy direct»                                                     |
| `btn`                         | кнопка «View all» і «Send», стани default / hover / active           |
| `field`                       | `--textarea`; стани hover, focus-visible, заповнене, `:user-invalid` |
| `contact-form`                | форма контактів                                                      |
| `contacts`                    | Phone, Email, Address                                                |
| `contact`                     | секція «Contact us»                                                  |
| `banner`                      | нижній повноширинний банер                                           |
| `u-visually-hidden` (utility) | приховані `label` полів форми                                        |

## Архітектура стилів

```
src/styles/
├─ main.scss          #єдина точка входу
├─ layers/            #оголошення порядку шарів: @layer reset, base, layout, components, utilities;
├─ abstracts/         #змінні, брейкпоінти, функції, міксини
├─ reset/             #скидання стилів браузера         @layer reset
├─ base/              #:root (custom properties), body, a  @layer base
├─ layout/            #l-grid, l-header, l-section     @layer layout
├─ components/        #БЕМ-блоки: один блок, один файл @layer components
└─ utilities/         #допоміжні класи (u-...)         @layer utilities
```

**Іменування.**
BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Елемент елемента не створюється. Layout-класи мають префікс `l-`, утиліти `u-`. Правила перевіряє Stylelint.

**Порядок каскаду.**
Порядок шарів оголошується один раз на початку `main.scss` (через `@use 'layers'`): `reset → base → layout → components → utilities`. Кожен partial обгортає свої правила у відповідний `@layer`. Пізніший шар завжди сильніший за ранній, незалежно від специфічності селектора, тож правило з `utilities` перемагає правило з `components`. Стилів поза шарами немає. Правила без шару мали б вищий пріоритет за всі шари.

Утиліта `.u-hidden` (`display: none`) із шару `utilities` перемагає правило `.phone:hover .phone__number` із шару `components`, хоча специфічність другого вища. Причина в порядку шарів: пізніший шар сильніший за ранній, а специфічність порівнюється лише всередині одного шару. Тож `!important` не потрібен.

## Модульна сітка

Сітка реалізована на CSS Grid в одному класі `l-grid`. Кількість колонок, проміжок і поля задаються custom properties (`--grid-cols`, `--grid-gutter`, `--grid-margin`) в `base/_root.scss` і змінюються в медіазапитах (mobile-first).

| Брейкпоінт | Колонок | Ширина колонки | Проміжок (gutter) | Поле (margin) | Перевірка                    |
| ---------- | ------- | -------------- | ----------------- | ------------- | ---------------------------- |
| 320 px     | 2       | 130 px         | 20 px             | 20 px         | 2·130 + 20 + 2·20 = 320      |
| 744 px     | 6       | 80 px          | 24 px             | 72 px         | 6·80 + 5·24 + 2·72 = 744     |
| 1260 px    | 12      | 63 px          | 24 px             | 120 px        | 12·63 + 11·24 + 2·120 = 1260 |

```scss
.l-grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr));
  column-gap: var(--grid-gutter);
  padding-inline: var(--grid-margin);
  max-width: rem(1260);
  margin-inline: auto;
}
```

## Pixel Perfect

| 320 px                  | 744 px                  | 1260 px                   |
| ----------------------- | ----------------------- | ------------------------- |
| ![320](docs/pp-320.png) | ![744](docs/pp-744.png) | ![1260](docs/pp-1260.png) |

## Валідація та продуктивність

Демо: https://kristinasalo8.github.io/landing-bose/

### W3C Validator

![W3C Validator](docs/w3c.png)

### PageSpeed Insights

| Мобільна версія                      | Десктопна версія                       |
| ------------------------------------ | -------------------------------------- |
| ![Mobile](docs/pagespeed-mobile.png) | ![Desktop](docs/pagespeed-desktop.png) |

|                | Mobile | Desktop |
| -------------- | ------ | ------- |
| Performance    | 93     | 100     |
| Accessibility  | 97     | 97      |
| Best Practices | 100    | 100     |
| SEO            | 100    | 100     |
