// place files you want to import through the `$lib` alias in this folder.
export const dummy_door = {
	"source": "https://www.youtube.com/watch?v=dQw4w9WgXcQ&pp=ygUXbmV2ZXIgZ29ubmEgZ2l2ZSB5b3UgdXA%3D",
	"audio": "/audio/rick.webm"
}

export function check_day(date: string | Date): boolean {
    if (!import.meta.env.PROD) return true;

    const today = new Date();
    const todayKey = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
        .map((value, index) => index === 0 ? String(value) : String(value).padStart(2, '0'))
        .join('-');
    const dateKey = typeof date === 'string'
        ? date.slice(0, 10)
        : [date.getFullYear(), date.getMonth() + 1, date.getDate()]
            .map((value, index) => index === 0 ? String(value) : String(value).padStart(2, '0'))
            .join('-');

    return dateKey <= todayKey;
}