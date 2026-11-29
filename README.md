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
