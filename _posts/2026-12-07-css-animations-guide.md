---
layout: post
title: "CSS-анимации: полное руководство для начинающих"
date: 2026-11-27 09:00:00 +0700
categories: [css]
tags: [css]
author: "Дмитрий Григорьев"
# cover: /assets/img/posts/how_one_hosting.webp
# image_alt: "Десять сайтов на одном хостинге вышли из строя: массовое заражение и восстановление"
description: "Подробное руководство по созданию анимаций в CSS с практическими примерами кода. Разработка сайта новосибирск"
permalink: /css/animation
---


*Анимация на сайте — это не просто красивая картинка. Это мощный инструмент, который помогает пользователю понять интерфейс, привлекает внимание к важным элементам и делает взаимодействие с сайтом более приятным. В этой статье мы разберем все способы создания анимаций в CSS от простого к сложному.*

* TOC
{:toc}

# CSS-анимации: полное руководство для начинающих


## Почему именно CSS?

Прежде чем углубляться в код, давайте поймем, почему стоит использовать CSS для анимаций:

- **Производительность**: CSS-анимации работают быстрее JavaScript, так как используют аппаратное ускорение браузера
- **Простота**: Не нужно писать сложные скрипты
- **Поддержка**: Работают во всех современных браузерах
- **Отзывчивость**: Легко адаптировать под разные устройства

## Базовые свойства анимации

### Transition (переходы)

Самый простой способ добавить анимацию — использовать свойство `transition`. Оно позволяет плавно изменять стили при определенных событиях.

```css
.button {
    background-color: #3498db;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    
    /* Плавный переход за 0.3 секунды */
    transition: all 0.3s ease;
}

.button:hover {
    background-color: #2980b9;
    transform: scale(1.05);
}
```

Давайте разберем синтаксис **transition:**

```css
  transition: property duration timing-function delay;
```

- **property** — какое свойство анимировать (можно указать конкретное или all)
- **duration** — длительность анимации (в секундах s или миллисекундах ms)
- **timing-function** — функция времени (как будет меняться скорость)
- **delay** — задержка перед началом анимации

**Функции времени (timing functions)**

```css
/* Линейная — равномерная скорость */
transition: all 0.5s linear;

/* Ease — медленный старт, быстрый серединный участок, медленный конец */
transition: all 0.5s ease;

/* Ease-in — медленный старт */
transition: all 0.5s ease-in;

/* Ease-out — медленный конец */
transition: all 0.5s ease-out;

/* Ease-in-out — медленный старт и конец */
transition: all 0.5s ease-in-out;

/* cubic-bezier — собственная кривая Безье */
transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
```
## Практический пример: карточка товара

```html
<div class="product-card">
    <img src="product.jpg" alt="Товар">
    <h3>Название товара</h3>
    <p>Описание</p>
    <button>Купить</button>
</div>
```

```css
.product-card {
    width: 300px;
    border: 1px solid #ddd;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
}

.product-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.product-card:hover img {
    transform: scale(1.1);
}
```

### Keyframes: сложные анимации

Когда нужно больше контроля над анимацией, используются ключевые кадры (@keyframes).

#### Синтаксис @keyframes

```css
@keyframes название-анимации {
    0% {
        /* начальное состояние */
    }
    50% {
        /* промежуточное состояние */
    }
    100% {
        /* конечное состояние */
    }
}
```

Или можно использовать ключевые слова:


```css
@keyframes название-анимации {
    from {
        /* начальное состояние */
    }
    to {
        /* конечное состояние */
    }
}
```

Свойства animation

```css
.element {
    animation: name duration timing-function delay iteration-count direction fill-mode play-state;
}
```

Разберем каждое свойство:

- **name** — имя анимации (соответствует имени в @keyframes)
- **duration** — длительность одного цикла
- **timing-function** — функция времени
- **delay** — задержка перед стартом
- **iteration-count** — количество повторений (число или infinite)
- **direction** — направление (normal, reverse, alternate, alternate-reverse)
- **fill-mode** — что происходит до/после анимации (none, forwards, backwards, both)
- **play-state** — состояние воспроизведения (running, paused)

#### Пример 1: Пульсирующая кнопка

```css
@keyframes pulse {
    0% {
        transform: scale(1);
        box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.7);
    }
    70% {
        transform: scale(1.05);
        box-shadow: 0 0 0 10px rgba(52, 152, 219, 0);
    }
    100% {
        transform: scale(1);
        box-shadow: 0 0 0 0 rgba(52, 152, 219, 0);
    }
}

.pulse-button {
    background-color: #3498db;
    color: white;
    padding: 15px 30px;
    border: none;
    border-radius: 50px;
    font-size: 16px;
    cursor: pointer;
    animation: pulse 2s infinite;
}
```

#### Пример 2: Загрузчик (spinner)

```css
@keyframes spin {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

.spinner {
    width: 50px;
    height: 50px;
    border: 5px solid #f3f3f3;
    border-top: 5px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}
```

```html
<div class="spinner"></div>
```


#### Пример 3: Появление текста

```css
@keyframes fadeInUp {
    0% {
        opacity: 0;
        transform: translateY(30px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}

.fade-in-text {
    animation: fadeInUp 1s ease-out forwards;
}

/* Задержка для последовательного появления */
.fade-in-text:nth-child(1) {
    animation-delay: 0.2s;
}

.fade-in-text:nth-child(2) {
    animation-delay: 0.4s;
}

.fade-in-text:nth-child(3) {
    animation-delay: 0.6s;
}
```

### Продвинутые техники

#### Анимация нескольких свойств

```css
@keyframes complexAnimation {
    0% {
        transform: translateX(0) rotate(0deg);
        opacity: 1;
        background-color: #3498db;
    }
    50% {
        transform: translateX(100px) rotate(180deg);
        opacity: 0.5;
        background-color: #e74c3c;
    }
    100% {
        transform: translateX(200px) rotate(360deg);
        opacity: 1;
        background-color: #2ecc71;
    }
}

.complex-element {
    width: 50px;
    height: 50px;
    animation: complexAnimation 3s ease-in-out infinite alternate;
}
```

#### Управление анимацией через JavaScript

Хотя CSS-анимации работают автономно, иногда нужно управлять ими через JavaScript:

```javascript
// Получаем элемент
const element = document.querySelector('.animated-element');

// Ставим на паузу
element.style.animationPlayState = 'paused';

// Возобновляем
element.style.animationPlayState = 'running';

// Слушаем событие окончания анимации
element.addEventListener('animationend', function() {
    console.log('Анимация завершена!');
});
```

#### Оптимизация производительности

Не все свойства одинаково хороши для анимации. Вот рейтинг от лучшего к худшему:

✅ **Отлично (используют GPU):**

- transform (translate, scale, rotate)
- opacity

⚠️ **Нормально:**

- color
- background-color
- box-shadow

❌ **Плохо (вызывают перерисовку):**

- width, height
- margin, padding
- top, left, right, bottom
- font-size

**Совет:** Всегда используйте transform вместо изменения позиционных свойств.

```css
/* ❌ Плохо */
.bad-animation {
    animation: moveBad 1s ease;
}

@keyframes moveBad {
    0% { left: 0; }
    100% { left: 100px; }
}

/* ✅ Хорошо */
.good-animation {
    animation: moveGood 1s ease;
}

@keyframes moveGood {
    0% { transform: translateX(0); }
    100% { transform: translateX(100px); }
}
```

### Адаптивность анимаций

Важно учитывать предпочтения пользователей и возможности устройств:

#### Уважение к prefers-reduced-motion

Некоторые пользователи отключают анимации из-за проблем со здоровьем (головокружения, мигрени).

```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

#### Отключение на мобильных устройствах


```css
@media (max-width: 768px) {
    .complex-animation {
        animation: none;
    }
}
```

### Готовые примеры для вашего сайта

#### 1. Hover-эффект для ссылки

```css
.animated-link {
    position: relative;
    text-decoration: none;
    color: #333;
}

.animated-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background-color: #3498db;
    transition: width 0.3s ease;
}

.animated-link:hover::after {
    width: 100%;
}
```

#### 2. Парящая карточка

```css
.floating-card {
    animation: float 3s ease-in-out infinite;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-20px);
    }
}
```

#### 3. Прогресс-бар

```css
.progress-bar {
    width: 100%;
    height: 10px;
    background-color: #ecf0f1;
    border-radius: 5px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background-color: #3498db;
    width: 0;
    animation: fillProgress 2s ease-out forwards;
}

@keyframes fillProgress {
    0% {
        width: 0;
    }
    100% {
        width: 100%;
    }
}
```

#### 4. Мерцающий текст

```css
.blinking-text {
    animation: blink 1.5s ease-in-out infinite;
}

@keyframes blink {
    0%, 100% {
        opacity: 1;
    }
    50% {
        opacity: 0.3;
    }
}
```

## Лучшие практики

### 1. Используйте осмысленные названия

```css
/* ❌ Плохо */
@keyframes anim1 { ... }

/* ✅ Хорошо */
@keyframes slideInFromLeft { ... }
```

#### 2. Группируйте связанные анимации

```css
/* Вместо этого */
.element {
    animation: fadeIn 0.5s ease;
    animation: slideUp 0.5s ease;
}

/* Делайте так */
.element {
    animation: fadeInSlideUp 0.5s ease;
}

@keyframes fadeInSlideUp {
    0% {
        opacity: 0;
        transform: translateY(20px);
    }
    100% {
        opacity: 1;
        transform: translateY(0);
    }
}
```

#### 3. Тестируйте на разных устройствах

Проверяйте производительность анимаций на слабых устройствах. Используйте Chrome DevTools → Performance tab для анализа.

#### 4. Не переусердствуйте

Анимация должна помогать, а не отвлекать. Избегайте:

- Слишком быстрых анимаций (менее 200ms)
- Слишком медленных анимаций (более 1s без причины)
- Одновременных анимаций множества элементов
- Резких, дерганых движений


## Заключение

CSS-анимации — это мощный инструмент, который может значительно улучшить пользовательский опыт. Начните с простых transition, постепенно переходите к @keyframes, и всегда помните о производительности и доступности.

### Ключевые выводы:

- Используйте transform и opacity для лучшей производительности
- Учитывайте prefers-reduced-motion для доступности
- Тестируйте анимации на реальных устройствах
- Не злоупотребляйте анимациями — они должны помогать, а не мешать

Практикуйтесь, экспериментируйте и создавайте красивые, функциональные анимации для ваших проектов!