## Заголовок:

В статьях блога, старых карточках проектов и служебных страницах есть внутренние ссылки, открывающие страницу 404

## Окружение

- Браузер: Yandex Browser 26.4.3.894 (64-bit)
- Операционная система: Windows 10 Pro
- Разрешение: 1920x1080
- URL: https://tecomgroup.ru/
- Дата проверки: 06.06.2026

## Предусловия

Пользователь находится на опубликованных страницах портала `tecomgroup.ru` и переходит по внутренним ссылкам из текста, карточек проектов, блока навигации или служебных страниц.

## Шаги воспроизведения

1. Открыть одну из страниц-источников, например:
   - https://tecomgroup.ru/blog/30-let-na-odnoi-volne-tekom
   - https://tecomgroup.ru/blog/tekomudoveryayut-klyuchevie-proekti
   - https://tecomgroup.ru/products/cisuss/
2. Перейти по ссылкам на странице.
3. Обратить внимание на ошибку 404 у открывшейся страницы.

## Фактический результат

Часть внутренних ссылок ведет на страницу ошибки `Страница не найдена` с ошибкой 404.

Примеры обнаруженных некорректных ссылок:

| Страница-источник                                                            | Текст ссылки для перехода                                                                               | Некорректная ссылка                                                               |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `https://tecomgroup.ru/fail-form`                                            | `Перейти к контактам`                                                                                   | `https://tecomgroup.ru/contacts`                                                  |
| `https://tecomgroup.ru/page110098956.html`                                   | `Перейти к контактам`                                                                                   | `https://tecomgroup.ru/contacts`                                                  |
| `https://tecomgroup.ru/blog/30-let-na-odnoi-volne-tekom`                     | `SRT agent`, `finder`, `Profanity`, `новый мощный видеоплеер`, `лидеров`, `индустриальных`, `принимали` | `https://tecomgroup.ru/srtagent`                                                  |
| `https://tecomgroup.ru/blog/ren-tv-doveryaet-proverku-kachestva-mediafailov` | `ссылке`                                                                                                | `https://tecomgroup.ru/ren-tv-orbox`                                              |
| `https://tecomgroup.ru/products/cisuss/`                                     | `Смотреть кейс`                                                                                         | `https://tecomgroup.ru/tpost/ho5pziiv51-tekom-realizoval-sistemu-avtomatizirovan` |
| `https://tecomgroup.ru/72645783656736753683`                                 | `Наши проекты`                                                                                          | `https://tecomgroup.ru/company/projects/`                                         |

## Ожидаемый результат

Опубликованные внутренние ссылки должны открывать существующие страницы сайта или перенаправлять пользователя через на актуальный URL адрес.

Например:

- `https://tecomgroup.ru/contacts` должен перенаправлять на `https://tecomgroup.ru/contacts/`, либо должна сразу использоваться ссылка на `https://tecomgroup.ru/contacts/`
