import { story_data } from './story_data.js';

export const gallery_photos = [...new Map(
    Object.entries(story_data).flatMap(([day, events]) => events
        .filter((event) => event.type === 'image' && event.image)
        .map((event) => [event.image, {
            image: event.image,
            day,
            title: event.title || event.text || '채팅 사진'
        }]))
).values()];

const gallery_photo_names = new Set(gallery_photos.map((photo) => photo.image));

export function get_received_photo_names(messages) {
    if (!Array.isArray(messages)) {
        return [];
    }

    return [...new Set(messages
        .filter((message) => message?.sender === 'image' && gallery_photo_names.has(message.image))
        .map((message) => message.image))];
}
