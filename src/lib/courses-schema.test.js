import { expect, test } from 'bun:test';
import { courseSchema, courseSlug, courseSlots, playableCourse, splitFeaturedCourses, featuredSlotSchema, youtubeVideoId, visibleCourses } from './courses-schema';

const course = { slot: 1, title: 'Clay', description: 'En introduktion', link: 'https://example.com/kurs', image_path: '' };
test('only courses with a title and valid material appear publicly', () => {
  const rows = courseSlots([
    { ...course, image_url: '' },
    { ...course, slot: 2, title: ' ', image_url: '' },
    { ...course, slot: 3, link: '', image_url: '' },
  ]);
  expect(visibleCourses(rows).map(row => row.slot)).toEqual([1]);
});
test('an empty featured slot falls back to a populated course', () => {
  const rows = visibleCourses(courseSlots([{ ...course, slot: 5, image_url: '' }]));
  const { featured, remaining } = splitFeaturedCourses(rows, 1);
  expect(featured?.slot).toBe(5);
  expect(remaining).toEqual([]);
  expect(splitFeaturedCourses(visibleCourses(courseSlots([])), 1).featured).toBeUndefined();
});
test('kursadressen bygger på namnet med svenska bokstäver och mellanslag omvandlade', () => {
  expect(courseSlug('Så hittar du företag i Clay!', 1)).toBe('sa-hittar-du-foretag-i-clay');
  expect(courseSlug('Source Companies', 7)).toBe('source-companies');
});
test('kurser med samma namn får unika namnbaserade adresser', () => {
  const rows = courseSlots([{ ...course, image_url: '' }, { ...course, slot: 2, image_url: '' }, { ...course, slot: 3, title: 'Clay 2', image_url: '' }]);
  expect(rows.slice(0, 3).map(row => row.slug)).toEqual(['clay', 'clay-2', 'clay-2-2']);
  expect(new Set(rows.map(row => row.slug)).size).toBe(13);
});
test('tomma eller numeriska kursnamn får inte en rent numerisk adress', () => {
  expect(courseSlug('', 1)).toBe('kurs-ett');
  expect(courseSlug('123', 1)).toBe('kurs-123');
});
test('kursen bevarar två separat administrerbara textkolumner', () => {
  const parsed = courseSchema.parse({ ...course, text_left: 'Vänster text\nNy rad', text_right: 'Höger text' });
  expect(parsed.text_left).toBe('Vänster text\nNy rad');
  expect(parsed.text_right).toBe('Höger text');
});
test('YouTube-länken från videosidan kan bäddas in för en kurs', () => {
  expect(youtubeVideoId('https://www.youtube.com/watch?v=nhavaTItghE')).toBe('nhavaTItghE');
  expect(youtubeVideoId('https://youtu.be/nhavaTItghE?t=30')).toBe('nhavaTItghE');
  expect(youtubeVideoId('https://youtube.com.evil.test/watch?v=nhavaTItghE')).toBeNull();
});
test('kurssidan har exakt 13 kursplatser', () => {
  const slots = courseSlots([]);
  expect(slots.length).toBe(13);
  expect(slots.map(c => c.slot)).toEqual([1,2,3,4,5,6,7,8,9,10,11,12,13]);
});
test('de 12 övriga kurserna ligger efter den utvalda kursen', () => expect(courseSlots([]).slice(1).length).toBe(12));
test('alla 13 kurser kan väljas som utvald utan att dupliceras', () => {
  for (let slot = 1; slot <= 13; slot++) {
    const { featured, remaining } = splitFeaturedCourses(courseSlots([]), slot);
    expect(featured.slot).toBe(slot);
    expect(remaining.length).toBe(12);
    expect(remaining.some(course => course.slot === slot)).toBe(false);
    expect(new Set([featured, ...remaining].map(course => course.slot)).size).toBe(13);
  }
});
test('utvald kurs måste vara en av de 13 kursplatserna', () => {
  expect(featuredSlotSchema.safeParse(13).success).toBe(true);
  expect(featuredSlotSchema.safeParse(14).success).toBe(false);
  expect(featuredSlotSchema.safeParse(0).success).toBe(false);
});
test('befintligt kursinnehåll bevaras på rätt kursplats', () => expect(courseSlots([{ ...course, slot: 5, image_url: '' }])[4].title).toBe('Clay'));
test('admin kan inte lägga till en fjortonde kursplats', () => expect(courseSchema.safeParse({ ...course, slot: 14 }).success).toBe(false));
test('kurslänkar accepterar interna och externa sidor', () => {
  expect(playableCourse({ link: '/clay' })).toBe(true);
  expect(playableCourse(course)).toBe(true);
});
test('play avvisar tomma och osäkra länkar', () => {
  expect(playableCourse({ link: '' })).toBe(false);
  expect(playableCourse({ link: 'javascript:alert(1)' })).toBe(false);
  expect(courseSchema.safeParse({ ...course, link: '//example.com' }).success).toBe(false);
});