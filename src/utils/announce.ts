import { ANNOUNCE_CHANNEL_ID, ANNOUNCE_ROLE_ID } from "~/env";
import type { RestManager } from "@discordeno/rest";

/**
 * Announce collab
 * @param rest The Discordeno REST manager
 * @param data The data needed to announce a collab
 */
export async function announceCollab(
	rest: RestManager,
	{
		name,
		hostId,
		threadId,
		avatarUrl,
	}: {
		name: string;
		hostId: string;
		threadId: string;
		avatarUrl: string;
	},
) {
	let imageUrl: string | undefined = undefined;
	try {
		const starterMessage = await rest.getMessage(threadId, threadId);
		imageUrl = starterMessage?.attachments?.[0]?.url;
	} catch {}

	await rest.sendMessage(ANNOUNCE_CHANNEL_ID, {
		content: `<@&${ANNOUNCE_ROLE_ID}>`,
		embeds: [
			{
				color: 0xfc0303,
				description: `
					# ${name} hosted by <@${hostId}> is now taking entries!
					## Check it out here! <#${threadId}>
				`.trim(),
				thumbnail: { url: avatarUrl },
				image: imageUrl ? { url: imageUrl } : undefined,
			},
		],
	});
}
