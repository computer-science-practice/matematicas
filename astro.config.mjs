// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'matematicas',
	exerciseTypes: {
		matematica: './src/components/exercises/MathAnswer.astro',
	},
	figures: '@computer-science-practice/toolkit/figures',
	calculator: true,
	parts: [
		{ label: { es: 'Números y álgebra', en: 'Numbers and algebra' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Funciones', en: 'Functions' }, topics: [6, 7, 8, 9] },
		{ label: { es: 'Cálculo', en: 'Calculus' }, topics: [10, 11, 12] },
	],
	name: { es: 'Matemáticas para la Ingeniería', en: 'Mathematics for Engineering' },
	starlight: { customCss: ['./src/styles/matematicas.css', '@computer-science-practice/toolkit/styles/figures.css'] },
	description: {
		es: 'Repaso de las matemáticas básicas de la carrera: números, ecuaciones, matrices, funciones, derivadas e integrales.',
		en: 'A refresher of the basic mathematics of the degree: numbers, equations, matrices, functions, derivatives and integrals.',
	},
});
