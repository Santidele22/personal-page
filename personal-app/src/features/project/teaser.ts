import type { Project } from '../../entities/project/types';

/** Cards the landing teaser renders: one headline plus a four-card grid. */
export const TEASER_SIZE = 5;

/** Widest page the API serves (`MAX_LIMIT` in the backend query DTO), so the
 * teaser sees every stored project instead of the first page of the archive. */
export const TEASER_POOL_LIMIT = 50;

/**
 * Portada selection (`projects-teaser-featured` L1): the featured project
 * leads the landing and the rest follow newest first. The backend answers the
 * archive in deterministic `id ASC` order (issue 47 S6), so a plain first page
 * would only ever show the oldest projects and a project published today would
 * wait behind them.
 */
export function selectTeaserCards(cards: Project[], size: number = TEASER_SIZE): Project[] {
	return [...cards]
		.sort((a, b) => Number(b.featured === true) - Number(a.featured === true) || b.id - a.id)
		.slice(0, size);
}
