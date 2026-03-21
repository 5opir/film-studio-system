/**
 * Конвертирует ссылку видео в embed-формат для воспроизведения
 * Поддерживает: YouTube, RuTube, Vimeo, прямые ссылки
 */
export function convertToEmbedUrl(url: string): string {
  if (!url) return url;
  
  // YouTube
  const youtubeMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
  if (youtubeMatch) {
    const videoId = youtubeMatch[1];
    return `https://www.youtube.com/watch?v=${videoId}`;
  }
  
  // RuTube
  if (url.includes('/play/embed/') || url.includes('/embed/')) {
    return url;
  }
  const rutubeMatch = url.match(/rutube\.ru\/video\/([a-f0-9]+)\/?/i);
  if (rutubeMatch) {
    const videoId = rutubeMatch[1];
    return `https://rutube.ru/play/embed/${videoId}`;
  }
  
  // Для других ссылок возвращаем как есть
  return url;
}
