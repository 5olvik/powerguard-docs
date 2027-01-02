export const release = {
  version: '1.4.26',
  checked: '2027-01-02',
  preview: true,
  base: '/powerguard-docs/'
}

export function appLink(en, test = false) {
  return 'https://homey.app/' + (en ? 'en-us' : 'no-no') + '/app/no.powerguard/' + (test ? 'test/' : '')
}
