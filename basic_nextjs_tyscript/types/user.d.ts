export interface User {
  name: string,
  email: string,
  id: number,
  address: {
    street: string,
    city: string,
    zipcode: string,
    suite: string,
    geo: {
      lat: string,
      lng: string
    },

  }
  phone: string,
  website: string,
  company: {
    name: string,
    catchPhrase: string,
    bs: string
  }
}