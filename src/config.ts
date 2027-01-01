/** Single place to edit the invitation's content. */
export const config = {
  bride: 'Hend',
  groom: 'Ibrahim',
  /** Start of the party, Cairo time (Egypt is UTC+2 in January). Drives the date and the countdown. */
  dateISO: '2027-01-08T19:00:00+02:00',
  timeZone: 'Africa/Cairo',
  dateDisplay: '08.01.2027',
  /** Keep in step with the hour in dateISO. */
  timeDisplay: 'الساعة 7 مساءً',
  venueName: 'قاعة أوركيد',
  mapsUrl: 'https://maps.app.goo.gl/zgbpv1cWpppr3SR87',
  /**
   * Optional background music. Drop a file you have the rights to use into
   * /public (e.g. /public/music.mp3) and set this to '/music.mp3'.
   * While empty, the music button is hidden.
   */
  musicSrc: '',
} as const

const target = new Date(config.dateISO)
export const weddingWeekday = new Intl.DateTimeFormat('ar-EG', {
  weekday: 'long',
  timeZone: config.timeZone,
}).format(target)
