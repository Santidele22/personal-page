import { describe, expect, it } from 'vitest';
import type { Project } from '../../entities/project/types';
import { selectTeaserCards } from './teaser';

/**
 * Portada teaser selection: the featured project always leads the landing and
 * the rest follow newest first, so a project published today reaches the
 * portada instead of waiting behind the archive's oldest-first pages.
 */

const card = (id: number, overrides: Partial<Project> = {}): Project => ({
	id,
	name: `Proyecto ${id}`,
	icon: 'blocks',
	tagline: '',
	description: '',
	stack: [],
	status: 'en-produccion',
	statusLabel: 'En producción',
	type: 'full-stack',
	typeLabel: 'Full-stack',
	repoUrl: '',
	...overrides,
});

describe('selectTeaserCards', () => {
	it('leads with the featured project even when newer ones exist', () => {
		const cards = [card(1, { featured: true }), card(2), card(3)];

		expect(selectTeaserCards(cards)[0]?.name).toBe('Proyecto 1');
	});

	it('orders the remaining cards newest first', () => {
		const cards = [card(3), card(1), card(2)];

		expect(selectTeaserCards(cards).map((project) => project.id)).toEqual([3, 2, 1]);
	});

	it('caps the teaser at five cards and keeps the newest of the rest', () => {
		const cards = [1, 2, 3, 4, 5, 6, 7].map((id) => card(id));

		expect(selectTeaserCards(cards).map((project) => project.id)).toEqual([7, 6, 5, 4, 3]);
	});

	it('leaves the incoming array untouched', () => {
		const cards = [card(1), card(2)];
		const names = cards.map((project) => project.name);

		selectTeaserCards(cards);

		expect(cards.map((project) => project.name)).toEqual(names);
	});
});
