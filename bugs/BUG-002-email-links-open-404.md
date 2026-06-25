## Заголовок:

На некоторых страницах email `tecom.info@tecomgroup.ru` указан без ссылки `mailto:`, из-за чего браузер открывает не почтовый клиент, а несуществующий адрес с ошибкой 404.

## Окружение

- Браузер: Yandex Browser 26.4.3.894 (64-bit)
- Операционная система: Windows 10 Pro
- Разрешение: 1920x1080
- URL: https://tecomgroup.ru/
- Дата проверки: 06.06.2026

## Шаги воспроизведения

1. Открыть страницу, например:
   - https://tecomgroup.ru/products/octopus
   - https://tecomgroup.ru/services/montazhnye-raboty
   - https://tecomgroup.ru/solutions/sdn
   - https://tecomgroup.ru/partner-program
2. Найти email `tecom.info@tecomgroup.ru`.
3. Нажать на email.
4. Проверить, какой URL открывается.

## Фактический результат

Вместо открытия почтового клиента пользователь переходит на страницу с 404.

Примеры:

| Страница-источник                                  | Некорректно открывающийся URL                              |
| -------------------------------------------------- | ---------------------------------------------------------- |
| `https://tecomgroup.ru/products/octopus`           | `https://tecomgroup.ru/products/tecom.info@tecomgroup.ru`  |
| `https://tecomgroup.ru/services/montazhnye-raboty` | `https://tecomgroup.ru/services/tecom.info@tecomgroup.ru`  |
| `https://tecomgroup.ru/solutions/sdn`              | `https://tecomgroup.ru/solutions/tecom.info@tecomgroup.ru` |
| `https://tecomgroup.ru/partner-program`            | `https://tecomgroup.ru/tecom.info@tecomgroup.ru`           |

## Ожидаемый результат

Email должен быть оформлен как ссылка, с добавлением префикса `mailto:`:

```html
<a href="mailto:tecom.info@tecomgroup.ru">tecom.info@tecomgroup.ru</a>
```
