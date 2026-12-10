import {
	getTermsForEntries,
	type ContentBylineCredit,
	type ContentEntry,
	type TaxonomyTerm,
} from "emdash";
import type { Post } from "../../emdash-env";

/** A post plus the extras its card or list row renders. */
export interface PostListItem {
	post: ContentEntry<Post>;
	tags: TaxonomyTerm[];
	bylines: ContentBylineCredit[];
}

/**
 * Pairs each post with its tags and bylines. Tags come from a single batched
 * query, rather than one getEntryTerms() call per post (N round-trips).
 */
export async function withTags(
	posts: ContentEntry<Post>[],
): Promise<PostListItem[]> {
	const tagsByEntry = await getTermsForEntries(
		"posts",
		posts.map((post) => post.data.id),
		"tag",
	);
	return posts.map((post) => ({
		post,
		tags: tagsByEntry.get(post.data.id) ?? [],
		bylines: post.data.bylines ?? [],
	}));
}
