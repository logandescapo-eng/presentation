import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, BarChart3, Network, Award, Check, X } from 'lucide-react';

const RegressionPresentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);

  const slides = [
    // Slide 1: Title
    {
      title: "Regression Analysis:\nPolynomial, Ridge, and Lasso",
      titleRu: "Регрессионный анализ:\nПолиномиальная, Ridge и Lasso",
      content: (
        <div className="flex flex-col items-center justify-center h-full space-y-6">
          <TrendingUp size={80} className="text-blue-600" />
          <h1 className="text-5xl font-bold text-center text-gray-800">
            Regression Analysis Workshop
          </h1>
          <h2 className="text-4xl font-bold text-center text-gray-600">
            Семинар по регрессионному анализу
          </h2>
          <div className="mt-8 text-center space-y-2">
            <p className="text-2xl text-gray-700">Topic 1: Advanced Regression Techniques</p>
            <p className="text-xl text-gray-600">Тема 1: Продвинутые методы регрессии</p>
            <p className="text-lg text-gray-500 mt-4">April 3, 2026 / 3 апреля 2026</p>
          </div>
        </div>
      )
    },

    // Slide 2: Agenda
    {
      title: "Workshop Agenda / План семинара",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">English</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">1.</div>
                  <div>Introduction to Regression</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">2.</div>
                  <div>Linear Regression (Baseline)</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">3.</div>
                  <div>Polynomial Regression</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">4.</div>
                  <div>Ridge Regression (L2)</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">5.</div>
                  <div>Lasso Regression (L1)</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">6.</div>
                  <div>Model Comparison</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">7.</div>
                  <div>Business Applications</div>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">Русский</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">1.</div>
                  <div>Введение в регрессию</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">2.</div>
                  <div>Линейная регрессия (базовая)</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">3.</div>
                  <div>Полиномиальная регрессия</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">4.</div>
                  <div>Ridge регрессия (L2)</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">5.</div>
                  <div>Lasso регрессия (L1)</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">6.</div>
                  <div>Сравнение моделей</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-blue-600 font-bold">7.</div>
                  <div>Бизнес-приложения</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600">
            <p className="text-sm font-semibold">Duration: 40 minutes (20-min lecture + 20-min workshop)</p>
            <p className="text-sm font-semibold">Продолжительность: 40 минут (20 мин лекция + 20 мин практика)</p>
          </div>
        </div>
      )
    },

    // Slide 3: Dataset Introduction
    {
      title: "Dataset: Insurance Medical Costs",
      titleRu: "Набор данных: Медицинские страховые расходы",
      content: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-blue-600">Dataset Overview</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>1,338 samples</strong> (patients/пациентов)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>7 features:</strong> age, sex, BMI, children, smoker, region</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Target:</strong> charges (medical costs in $)</span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-blue-600">Обзор данных</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>1,338 образцов</strong> (пациентов)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>7 признаков:</strong> возраст, пол, ИМТ, дети, курильщик, регион</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600">•</span>
                  <span><strong>Целевая переменная:</strong> расходы (в долларах)</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
            <h3 className="text-lg font-bold mb-3">Key Statistics / Ключевая статистика</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-white p-3 rounded shadow">
                <div className="text-2xl font-bold text-blue-600">18-64</div>
                <div className="text-xs">Age Range / Возраст</div>
              </div>
              <div className="bg-white p-3 rounded shadow">
                <div className="text-2xl font-bold text-green-600">15-53</div>
                <div className="text-xs">BMI Range / ИМТ</div>
              </div>
              <div className="bg-white p-3 rounded shadow">
                <div className="text-2xl font-bold text-purple-600">$1.1K-$63K</div>
                <div className="text-xs">Charges / Расходы</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-yellow-50 p-4 rounded border-l-4 border-yellow-500">
              <p className="font-semibold">Why this dataset?</p>
              <p className="text-xs mt-1">Real business problem, non-linear relationships, perfect for regression demo</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded border-l-4 border-yellow-500">
              <p className="font-semibold">Почему эти данные?</p>
              <p className="text-xs mt-1">Реальная бизнес-задача, нелинейные зависимости, идеально для демонстрации регрессии</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 4: Linear Regression
    {
      title: "Linear Regression (Baseline)",
      titleRu: "Линейная регрессия (базовая)",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Concept</h3>
              <div className="bg-blue-50 p-4 rounded">
                <p className="font-mono text-sm">y = β₀ + β₁·age + β₂·bmi + β₃·smoker</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Simplest regression model</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Fast to compute</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Interpretable coefficients</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Cannot capture non-linearity</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Концепция</h3>
              <div className="bg-blue-50 p-4 rounded">
                <p className="font-mono text-sm">y = β₀ + β₁·возраст + β₂·ИМТ + β₃·курильщик</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Простейшая модель регрессии</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Быстро вычисляется</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Интерпретируемые коэффициенты</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600">✗</span>
                  <span>Не улавливает нелинейность</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-3">Performance Metrics / Метрики производительности</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-3 rounded shadow text-center">
                <div className="text-3xl font-bold text-blue-600">0.75</div>
                <div className="text-sm">R² Score</div>
                <div className="text-xs text-gray-500">Explains 75% variance</div>
                <div className="text-xs text-gray-500">Объясняет 75% дисперсии</div>
              </div>
              <div className="bg-white p-3 rounded shadow text-center">
                <div className="text-3xl font-bold text-green-600">$6,062</div>
                <div className="text-sm">RMSE</div>
                <div className="text-xs text-gray-500">Avg prediction error</div>
                <div className="text-xs text-gray-500">Средняя ошибка</div>
              </div>
              <div className="bg-white p-3 rounded shadow text-center">
                <div className="text-3xl font-bold text-purple-600">3</div>
                <div className="text-sm">Features / Признаки</div>
                <div className="text-xs text-gray-500">Age, BMI, Smoker</div>
                <div className="text-xs text-gray-500">Возраст, ИМТ, Курильщик</div>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 p-3 rounded border-l-4 border-yellow-500">
            <p className="text-sm"><strong>Limitation / Ограничение:</strong> Linear model creates a flat plane - cannot capture curved relationships between age/BMI and charges</p>
            <p className="text-sm">Линейная модель создает плоскую плоскость - не может уловить изогнутые зависимости между возраст/ИМТ и расходами</p>
          </div>
        </div>
      )
    },

    // Slide 5: Polynomial Regression
    {
      title: "Polynomial Regression",
      titleRu: "Полиномиальная регрессия",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">How it Works</h3>
              <div className="bg-blue-50 p-3 rounded text-sm">
                <p className="font-semibold mb-2">Transform features:</p>
                <p className="font-mono text-xs">[age, bmi] → [age, age², bmi, bmi², age·bmi]</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Captures non-linear patterns</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Models curved relationships</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Captures interactions (age·bmi)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>Risk of overfitting with high degrees</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Как это работает</h3>
              <div className="bg-blue-50 p-3 rounded text-sm">
                <p className="font-semibold mb-2">Преобразование признаков:</p>
                <p className="font-mono text-xs">[возраст, ИМТ] → [возраст, возраст², ИМТ, ИМТ², возраст·ИМТ]</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Выявляет нелинейные паттерны</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Моделирует изогнутые зависимости</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Выявляет взаимодействия (возраст·ИМТ)</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-orange-600">⚠</span>
                  <span>Риск переобучения при высоких степенях</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-3">Degree Comparison / Сравнение степеней</h3>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="bg-white p-3 rounded shadow">
                <div className="font-bold text-gray-600 mb-2">Degree 1 (Linear)</div>
                <div className="text-lg font-bold text-blue-600">R² = 0.750</div>
                <div className="text-xs text-gray-500">3 features / признаков</div>
                <div className="mt-2 text-xs">Underfits / Недообучение</div>
              </div>
              <div className="bg-green-100 p-3 rounded shadow border-2 border-green-500">
                <div className="font-bold text-gray-600 mb-2">Degree 2 ⭐</div>
                <div className="text-lg font-bold text-green-600">R² = 0.861</div>
                <div className="text-xs text-gray-500">9 features / признаков</div>
                <div className="mt-2 text-xs">Best fit / Лучшая подгонка</div>
              </div>
              <div className="bg-white p-3 rounded shadow">
                <div className="font-bold text-gray-600 mb-2">Degree 3</div>
                <div className="text-lg font-bold text-orange-600">R² = 0.863</div>
                <div className="text-xs text-gray-500">19 features / признаков</div>
                <div className="mt-2 text-xs">Starts overfitting / Переобучение</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-3 rounded border-l-4 border-green-500 text-sm">
              <p className="font-semibold">Key Insight:</p>
              <p className="text-xs">Degree 2 improves R² from 0.75 to 0.86 (+11% improvement)</p>
            </div>
            <div className="bg-green-50 p-3 rounded border-l-4 border-green-500 text-sm">
              <p className="font-semibold">Ключевой вывод:</p>
              <p className="text-xs">Степень 2 улучшает R² с 0.75 до 0.86 (+11% улучшение)</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 6: Ridge Regression
    {
      title: "Ridge Regression (L2 Regularization)",
      titleRu: "Ridge регрессия (L2 регуляризация)",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Concept</h3>
              <div className="bg-blue-50 p-3 rounded text-sm">
                <p className="font-semibold mb-1">Cost Function:</p>
                <p className="font-mono text-xs">MSE + α·Σ(β²)</p>
                <p className="text-xs mt-2">α = regularization strength</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Shrinks coefficients toward zero</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Prevents overfitting</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Handles multicollinearity</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Keeps all features</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Концепция</h3>
              <div className="bg-blue-50 p-3 rounded text-sm">
                <p className="font-semibold mb-1">Функция затрат:</p>
                <p className="font-mono text-xs">MSE + α·Σ(β²)</p>
                <p className="text-xs mt-2">α = сила регуляризации</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Сжимает коэффициенты к нулю</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Предотвращает переобучение</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Обрабатывает мультиколлинеарность</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Сохраняет все признаки</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-3">Alpha Selection / Выбор альфа</h3>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div className="bg-white p-2 rounded shadow text-center">
                <div className="font-bold text-gray-600">α = 0.01</div>
                <div className="text-sm text-red-600">R² = 0.843</div>
                <div className="text-xs">Weak / Слабая</div>
              </div>
              <div className="bg-green-100 p-2 rounded shadow text-center border-2 border-green-500">
                <div className="font-bold text-gray-600">α = 1 ⭐</div>
                <div className="text-sm text-green-600">R² = 0.864</div>
                <div className="text-xs">Optimal</div>
              </div>
              <div className="bg-white p-2 rounded shadow text-center">
                <div className="font-bold text-gray-600">α = 100</div>
                <div className="text-sm text-orange-600">R² = 0.780</div>
                <div className="text-xs">Strong / Сильная</div>
              </div>
              <div className="bg-white p-2 rounded shadow text-center">
                <div className="font-bold text-gray-600">α = 1000</div>
                <div className="text-sm text-red-600">R² = 0.751</div>
                <div className="text-xs">Too strong / Слишком</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
              <p className="font-semibold">When to Use:</p>
              <p className="text-xs">• Many correlated features<br/>• All features likely relevant<br/>• Need stable predictions</p>
            </div>
            <div className="bg-purple-50 p-3 rounded border-l-4 border-purple-500">
              <p className="font-semibold">Когда использовать:</p>
              <p className="text-xs">• Много коррелированных признаков<br/>• Все признаки вероятно релевантны<br/>• Нужны стабильные предсказания</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 7: Lasso Regression
    {
      title: "Lasso Regression (L1 Regularization)",
      titleRu: "Lasso регрессия (L1 регуляризация)",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Concept</h3>
              <div className="bg-purple-50 p-3 rounded text-sm">
                <p className="font-semibold mb-1">Cost Function:</p>
                <p className="font-mono text-xs">MSE + α·Σ|β|</p>
                <p className="text-xs mt-2">L1 penalty (absolute values)</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-purple-600">★</span>
                  <span>Sets coefficients to EXACTLY zero</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-600">★</span>
                  <span>Automatic feature selection</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Creates sparse models</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>More interpretable</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Концепция</h3>
              <div className="bg-purple-50 p-3 rounded text-sm">
                <p className="font-semibold mb-1">Функция затрат:</p>
                <p className="font-mono text-xs">MSE + α·Σ|β|</p>
                <p className="text-xs mt-2">L1 штраф (абсолютные значения)</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-purple-600">★</span>
                  <span>Обнуляет коэффициенты ТОЧНО</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-600">★</span>
                  <span>Автоматический отбор признаков</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Создает разреженные модели</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>Более интерпретируемая</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-3">Feature Selection / Отбор признаков</h3>
            <div className="grid grid-cols-4 gap-2 text-xs">
              <div className="bg-white p-2 rounded shadow text-center">
                <div className="font-bold text-gray-600">α = 0.01</div>
                <div className="text-sm text-blue-600">9/9</div>
                <div className="text-xs">All features</div>
                <div className="text-xs">Все признаки</div>
              </div>
              <div className="bg-green-100 p-2 rounded shadow text-center border-2 border-green-500">
                <div className="font-bold text-gray-600">α = 0.5 ⭐</div>
                <div className="text-sm text-green-600">7/9</div>
                <div className="text-xs">Optimal</div>
                <div className="text-xs">Оптимально</div>
              </div>
              <div className="bg-white p-2 rounded shadow text-center">
                <div className="font-bold text-gray-600">α = 10</div>
                <div className="text-sm text-orange-600">3/9</div>
                <div className="text-xs">Sparse</div>
                <div className="text-xs">Разреженная</div>
              </div>
              <div className="bg-white p-2 rounded shadow text-center">
                <div className="font-bold text-gray-600">α = 1000</div>
                <div className="text-sm text-red-600">1/9</div>
                <div className="text-xs">Too sparse</div>
                <div className="text-xs">Слишком</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-2">Ridge vs Lasso Comparison</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-white p-3 rounded shadow">
                <p className="font-bold text-blue-600 mb-2">Ridge (L2)</p>
                <p className="text-xs">• Shrinks all coefficients<br/>• Never exactly zero<br/>• Keeps all features<br/>• Better when all features matter</p>
              </div>
              <div className="bg-white p-3 rounded shadow">
                <p className="font-bold text-purple-600 mb-2">Lasso (L1)</p>
                <p className="text-xs">• Sets some to zero<br/>• Feature selection<br/>• Sparse solutions<br/>• Better when many irrelevant</p>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 8: Model Comparison
    {
      title: "Model Comparison & Results",
      titleRu: "Сравнение моделей и результаты",
      content: (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
            <h3 className="text-xl font-bold mb-4 text-center">Final Performance / Итоговая производительность</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-800 text-white">
                  <tr>
                    <th className="p-2 text-left">Model / Модель</th>
                    <th className="p-2 text-center">R² Score</th>
                    <th className="p-2 text-center">RMSE ($)</th>
                    <th className="p-2 text-center">Features</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  <tr className="border-b">
                    <td className="p-2">Linear Regression<br/><span className="text-xs text-gray-500">Линейная регрессия</span></td>
                    <td className="p-2 text-center font-bold">0.750</td>
                    <td className="p-2 text-center">$6,062</td>
                    <td className="p-2 text-center">3</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2">Polynomial (deg 2)<br/><span className="text-xs text-gray-500">Полиномиальная (степень 2)</span></td>
                    <td className="p-2 text-center font-bold">0.861</td>
                    <td className="p-2 text-center">$4,601</td>
                    <td className="p-2 text-center">9</td>
                  </tr>
                  <tr className="border-b bg-green-50">
                    <td className="p-2 font-bold">Ridge (α=1) ⭐<br/><span className="text-xs text-gray-500">Ridge (α=1)</span></td>
                    <td className="p-2 text-center font-bold text-green-600">0.864</td>
                    <td className="p-2 text-center font-bold text-green-600">$4,555</td>
                    <td className="p-2 text-center">9</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2">Lasso (α=0.5)<br/><span className="text-xs text-gray-500">Lasso (α=0.5)</span></td>
                    <td className="p-2 text-center font-bold">0.862</td>
                    <td className="p-2 text-center">$4,587</td>
                    <td className="p-2 text-center">7</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-bold text-lg mb-2">Key Findings</h3>
              <ul className="space-y-1 text-sm">
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Ridge best overall performance</span>
                </li>
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Polynomial +11% over linear</span>
                </li>
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Regularization prevents overfitting</span>
                </li>
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Lasso selects 7/9 features</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-bold text-lg mb-2">Ключевые выводы</h3>
              <ul className="space-y-1 text-sm">
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Ridge лучшая общая производительность</span>
                </li>
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Полином +11% над линейной</span>
                </li>
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Регуляризация предотвращает переобучение</span>
                </li>
                <li className="flex gap-2">
                  <span>✓</span>
                  <span>Lasso отбирает 7/9 признаков</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-blue-100 p-3 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">+15%</div>
              <div className="text-xs">R² Improvement</div>
              <div className="text-xs">Улучшение R²</div>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <div className="text-2xl font-bold text-green-600">$1,507</div>
              <div className="text-xs">RMSE Reduction</div>
              <div className="text-xs">Снижение RMSE</div>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">86%</div>
              <div className="text-xs">Variance Explained</div>
              <div className="text-xs">Объясненная дисперсия</div>
            </div>
          </div>
        </div>
      )
    },

    // Slide 9: Business Applications
    {
      title: "Business Applications",
      titleRu: "Бизнес-приложения",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Insurance Pricing</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">💰</span>
                  <span>Use Ridge for production pricing model</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">📊</span>
                  <span>Include age² and BMI² in formulas</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">🎯</span>
                  <span>~$4,555 average prediction error</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>95% predictions within $12K</span>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-blue-600">Страховое ценообразование</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex gap-2">
                  <span className="text-blue-600">💰</span>
                  <span>Использовать Ridge для производственной модели</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">📊</span>
                  <span>Включить возраст² и ИМТ² в формулы</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">🎯</span>
                  <span>~$4,555 средняя ошибка предсказания</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-blue-600">✓</span>
                  <span>95% предсказаний в пределах $12K</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-lg">
            <h3 className="text-lg font-bold mb-3">Other Applications / Другие применения</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-semibold text-blue-600 mb-2">Polynomial Regression:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Economics: GDP growth modeling</li>
                  <li>• Marketing: Sales response curves</li>
                  <li>• Biology: Population dynamics</li>
                  <li>• Engineering: Material stress-strain</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold text-purple-600 mb-2">Ridge Regression:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Finance: Stock price prediction</li>
                  <li>• Medical: Disease risk assessment</li>
                  <li>• Real Estate: House pricing</li>
                  <li>• Weather: Temperature forecasting</li>
                </ul>
              </div>
            </div>
            <div className="mt-3">
              <p className="font-semibold text-green-600 mb-2">Lasso Regression:</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <li>• Medicine: Biomarker identification</li>
                  <li>• Marketing: Customer churn features</li>
                </div>
                <div>
                  <li>• Text Mining: Document classification</li>
                  <li>• Genomics: Gene selection</li>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500 text-sm">
              <p className="font-semibold mb-2">Recommendations:</p>
              <p className="text-xs">Deploy Ridge model for stable, accurate predictions. Monitor quarterly and retrain with new data. Use Lasso for feature importance analysis.</p>
            </div>
            <div className="bg-blue-50 p-3 rounded border-l-4 border-blue-500 text-sm">
              <p className="font-semibold mb-2">Рекомендации:</p>
              <p className="text-xs">Развернуть модель Ridge для стабильных, точных предсказаний. Мониторить ежеквартально и переобучать с новыми данными. Использовать Lasso для анализа важности признаков.</p>
            </div>
          </div>
        </div>
      )
    },

    // Slide 10: Key Takeaways
    {
      title: "Key Takeaways / Ключевые выводы",
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-600">English</h3>
              <div className="space-y-3 text-sm">
                <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                  <p className="font-bold mb-1">1. Linear → Polynomial</p>
                  <p className="text-xs">Adding polynomial features captures non-linear relationships, improving R² from 0.75 to 0.86</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                  <p className="font-bold mb-1">2. Regularization Power</p>
                  <p className="text-xs">Ridge and Lasso prevent overfitting while maintaining or improving performance</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg border-l-4 border-purple-500">
                  <p className="font-bold mb-1">3. Ridge vs Lasso</p>
                  <p className="text-xs">Ridge keeps all features (shrinks), Lasso selects important ones (zeros out)</p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg border-l-4 border-orange-500">
                  <p className="font-bold mb-1">4. Cross-Validation</p>
                  <p className="text-xs">Essential for finding optimal α. Use GridSearchCV for systematic tuning</p>
                </div>
                <div className="bg-pink-50 p-3 rounded-lg border-l-4 border-pink-500">
                  <p className="font-bold mb-1">5. Business Impact</p>
                  <p className="text-xs">Better predictions = more accurate pricing = reduced losses (~$1,500 improvement per prediction)</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-blue-600">Русский</h3>
              <div className="space-y-3 text-sm">
                <div className="bg-blue-50 p-3 rounded-lg border-l-4 border-blue-500">
                  <p className="font-bold mb-1">1. Линейная → Полиномиальная</p>
                  <p className="text-xs">Добавление полиномиальных признаков выявляет нелинейные зависимости, улучшая R² с 0.75 до 0.86</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                  <p className="font-bold mb-1">2. Сила регуляризации</p>
                  <p className="text-xs">Ridge и Lasso предотвращают переобучение, сохраняя или улучшая производительность</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg border-l-4 border-purple-500">
                  <p className="font-bold mb-1">3. Ridge против Lasso</p>
                  <p className="text-xs">Ridge сохраняет все признаки (сжимает), Lasso отбирает важные (обнуляет)</p>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg border-l-4 border-orange-500">
                  <p className="font-bold mb-1">4. Кросс-валидация</p>
                  <p className="text-xs">Необходима для поиска оптимального α. Использовать GridSearchCV для систематической настройки</p>
                </div>
                <div className="bg-pink-50 p-3 rounded-lg border-l-4 border-pink-500">
                  <p className="font-bold mb-1">5. Бизнес-влияние</p>
                  <p className="text-xs">Лучшие предсказания = более точное ценообразование = меньше потерь (~$1,500 улучшение на предсказание)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg text-center">
            <h3 className="text-2xl font-bold mb-3">Model Selection Guide</h3>
            <h3 className="text-xl font-bold mb-4">Руководство по выбору модели</h3>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="bg-white bg-opacity-20 p-3 rounded">
                <p className="font-bold mb-2">Linear / Линейная</p>
                <p className="text-xs">Quick baseline<br/>Быстрая базовая</p>
              </div>
              <div className="bg-white bg-opacity-20 p-3 rounded">
                <p className="font-bold mb-2">Ridge</p>
                <p className="text-xs">Production model<br/>Производственная</p>
              </div>
              <div className="bg-white bg-opacity-20 p-3 rounded">
                <p className="font-bold mb-2">Lasso</p>
                <p className="text-xs">Feature analysis<br/>Анализ признаков</p>
              </div>
            </div>
          </div>
        </div>
      )
    },

    // Quiz Slides Start Here
    {
      title: "Quiz Time! / Время викторины! 🎯",
      content: (
        <div className="flex flex-col items-center justify-center h-full">
          <Award size={80} className="text-yellow-500 mb-6" />
          <h2 className="text-4xl font-bold text-center mb-4">Ready to Test Your Knowledge?</h2>
          <h3 className="text-3xl font-bold text-center mb-8">Готовы проверить свои знания?</h3>
          <p className="text-xl text-center text-gray-600 mb-4">10 Questions / 10 Вопросов</p>
          <p className="text-lg text-center text-gray-500">Multiple choice and True/False</p>
          <p className="text-lg text-center text-gray-500">Множественный выбор и Верно/Неверно</p>
        </div>
      )
    }
  ];

  // Quiz questions
  const quizQuestions = [
    {
      id: 1,
      question: "What does polynomial regression help capture that linear regression cannot?",
      questionRu: "Что помогает уловить полиномиальная регрессия, чего не может линейная регрессия?",
      options: [
        { text: "Linear relationships / Линейные зависимости", correct: false },
        { text: "Non-linear relationships / Нелинейные зависимости", correct: true },
        { text: "Missing values / Пропущенные значения", correct: false },
        { text: "Categorical variables / Категориальные переменные", correct: false }
      ]
    },
    {
      id: 2,
      question: "In the formula MSE + α·Σ(β²), what does α control?",
      questionRu: "В формуле MSE + α·Σ(β²), что контролирует α?",
      options: [
        { text: "Model accuracy / Точность модели", correct: false },
        { text: "Regularization strength / Силу регуляризации", correct: true },
        { text: "Learning rate / Скорость обучения", correct: false },
        { text: "Number of features / Количество признаков", correct: false }
      ]
    },
    {
      id: 3,
      question: "What is the main difference between Ridge (L2) and Lasso (L1) regularization?",
      questionRu: "В чем основное различие между регуляризацией Ridge (L2) и Lasso (L1)?",
      options: [
        { text: "Ridge is faster / Ridge быстрее", correct: false },
        { text: "Lasso can set coefficients to exactly zero / Lasso может обнулить коэффициенты", correct: true },
        { text: "Ridge requires more data / Ridge требует больше данных", correct: false },
        { text: "Lasso only works with categorical data / Lasso работает только с категориальными данными", correct: false }
      ]
    },
    {
      id: 4,
      question: "True or False: A higher polynomial degree always leads to better test performance.",
      questionRu: "Верно или неверно: Более высокая степень полинома всегда приводит к лучшей производительности на тесте.",
      options: [
        { text: "True / Верно", correct: false },
        { text: "False / Неверно", correct: true }
      ]
    },
    {
      id: 5,
      question: "Which metric tells us the proportion of variance explained by the model?",
      questionRu: "Какая метрика показывает долю объясненной дисперсии модели?",
      options: [
        { text: "RMSE", correct: false },
        { text: "MAE", correct: false },
        { text: "R² Score", correct: true },
        { text: "MSE", correct: false }
      ]
    },
    {
      id: 6,
      question: "In our insurance dataset, which feature had the strongest correlation with charges?",
      questionRu: "В нашем наборе данных по страхованию, какой признак имел самую сильную корреляцию с расходами?",
      options: [
        { text: "Age / Возраст", correct: false },
        { text: "BMI / ИМТ", correct: false },
        { text: "Smoker status / Статус курильщика", correct: true },
        { text: "Region / Регион", correct: false }
      ]
    },
    {
      id: 7,
      question: "What does cross-validation help us find?",
      questionRu: "Что помогает нам найти кросс-валидация?",
      options: [
        { text: "Missing values / Пропущенные значения", correct: false },
        { text: "Optimal hyperparameters / Оптимальные гиперпараметры", correct: true },
        { text: "Outliers / Выбросы", correct: false },
        { text: "Data types / Типы данных", correct: false }
      ]
    },
    {
      id: 8,
      question: "True or False: Ridge regression eliminates features by setting their coefficients to zero.",
      questionRu: "Верно или неверно: Ridge регрессия исключает признаки, обнуляя их коэффициенты.",
      options: [
        { text: "True / Верно", correct: false },
        { text: "False / Неверно", correct: true }
      ]
    },
    {
      id: 9,
      question: "When transforming features for degree 2 polynomial regression with [age, bmi], how many features do we get?",
      questionRu: "При преобразовании признаков для полиномиальной регрессии степени 2 с [возраст, ИМТ], сколько признаков мы получаем?",
      options: [
        { text: "2", correct: false },
        { text: "4", correct: false },
        { text: "5 (age, age², bmi, bmi², age·bmi)", correct: true },
        { text: "6", correct: false }
      ]
    },
    {
      id: 10,
      question: "In our final model comparison, which model performed best on the test set?",
      questionRu: "В нашем итоговом сравнении моделей, какая модель показала лучшие результаты на тестовой выборке?",
      options: [
        { text: "Linear Regression / Линейная регрессия", correct: false },
        { text: "Polynomial degree 2 / Полиномиальная степень 2", correct: false },
        { text: "Ridge (α=1)", correct: true },
        { text: "Lasso (α=0.5)", correct: false }
      ]
    }
  ];

  const handleQuizAnswer = (questionId, optionIndex) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    quizQuestions.forEach(q => {
      const userAnswer = quizAnswers[q.id];
      if (userAnswer !== undefined && q.options[userAnswer].correct) {
        correct++;
      }
    });
    return correct;
  };

  const totalSlides = slides.length + quizQuestions.length + 1; // +1 for results slide
  const isQuizSection = currentSlide >= slides.length;
  const quizIndex = currentSlide - slides.length;

  return (
    <div className="w-full h-screen bg-gray-100 flex flex-col">
      {/* Slide Content */}
      <div className="flex-1 bg-white m-4 rounded-lg shadow-lg overflow-hidden">
        {!isQuizSection ? (
          // Regular slides
          <div className="h-full flex flex-col">
            {slides[currentSlide].title && (
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
                <h2 className="text-3xl font-bold">{slides[currentSlide].title}</h2>
                {slides[currentSlide].titleRu && (
                  <h3 className="text-2xl font-semibold mt-1 opacity-90">{slides[currentSlide].titleRu}</h3>
                )}
              </div>
            )}
            <div className="flex-1 overflow-auto p-8">
              {slides[currentSlide].content}
            </div>
          </div>
        ) : quizIndex < quizQuestions.length ? (
          // Quiz question slides
          <div className="h-full flex flex-col p-8">
            <div className="mb-6">
              <div className="text-sm text-gray-500 mb-2">Question {quizIndex + 1} of {quizQuestions.length}</div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${((quizIndex + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>
            
            <div className="flex-1 flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-2">{quizQuestions[quizIndex].question}</h3>
              <h4 className="text-xl text-gray-600 mb-8">{quizQuestions[quizIndex].questionRu}</h4>
              
              <div className="space-y-3">
                {quizQuestions[quizIndex].options.map((option, idx) => {
                  const isSelected = quizAnswers[quizQuestions[quizIndex].id] === idx;
                  const isCorrect = option.correct;
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => handleQuizAnswer(quizQuestions[quizIndex].id, idx)}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                        isSelected
                          ? showResults
                            ? isCorrect
                              ? 'border-green-500 bg-green-50'
                              : 'border-red-500 bg-red-50'
                            : 'border-blue-500 bg-blue-50'
                          : showResults && isCorrect
                            ? 'border-green-500 bg-green-50'
                            : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-lg">{option.text}</span>
                        {showResults && isSelected && (
                          isCorrect ? <Check className="text-green-600" /> : <X className="text-red-600" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          // Results slide
          <div className="h-full flex flex-col items-center justify-center p-8">
            <Award size={100} className="text-yellow-500 mb-6" />
            <h2 className="text-4xl font-bold mb-4">Quiz Results / Результаты викторины</h2>
            <div className="text-6xl font-bold text-blue-600 mb-4">
              {calculateScore()} / {quizQuestions.length}
            </div>
            <div className="text-2xl text-gray-600 mb-8">
              {calculateScore() === quizQuestions.length ? (
                <>Perfect Score! 🎉 / Идеально! 🎉</>
              ) : calculateScore() >= 7 ? (
                <>Great Job! 👏 / Отличная работа! 👏</>
              ) : calculateScore() >= 5 ? (
                <>Good Effort! 👍 / Хорошая попытка! 👍</>
              ) : (
                <>Keep Learning! 📚 / Продолжайте учиться! 📚</>
              )}
            </div>
            <div className="text-lg text-gray-500">
              Score: {((calculateScore() / quizQuestions.length) * 100).toFixed(0)}%
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="bg-gray-200 p-4 flex justify-between items-center">
        <button
          onClick={() => {
            setCurrentSlide(Math.max(0, currentSlide - 1));
            if (currentSlide === slides.length) setShowResults(false);
          }}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
        >
          <ChevronLeft size={20} />
          Previous / Назад
        </button>

        <div className="text-sm text-gray-600">
          Slide {currentSlide + 1} / {totalSlides}
        </div>

        {currentSlide === totalSlides - 1 ? (
          <button
            onClick={() => {
              setShowResults(true);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Show Results / Показать результаты
          </button>
        ) : (
          <button
            onClick={() => {
              setCurrentSlide(Math.min(totalSlides - 1, currentSlide + 1));
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Next / Далее
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default RegressionPresentation;