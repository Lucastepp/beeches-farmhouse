import { Component, HostListener, signal } from '@angular/core';

interface Accommodation {
  title: string;
  detail: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
}

interface Fact {
  value: string;
  label: string;
}

interface Place {
  name: string;
  note: string;
}

const bookingUrl = 'https://www.beeches-farmhouse.co.uk/availability-book-online/';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly menuOpen = signal(false);
  protected readonly bookingUrl = bookingUrl;
  protected readonly phone = '+44 (0) 7979 828581';
  protected readonly phoneHref = 'tel:+447979828581';
  protected readonly email = 'stay@beeches-farmhouse.co.uk';
  protected readonly emailHref = 'mailto:stay@beeches-farmhouse.co.uk';

  protected readonly facts: Fact[] = [
    { value: '8 miles', label: 'from Bath' },
    { value: 'Up to 30', label: 'group stays' },
    { value: 'Most stays', label: 'dog-friendly' },
    { value: 'Direct rates', label: 'best benefits' },
  ];

  protected readonly accommodation: Accommodation[] = [
    {
      title: 'Self-catering cottages',
      detail:
        'Three two-bedroom country cottages sleeping up to five people per cottage, with flexible sleeping arrangements and many bedrooms and bathrooms on the ground floor.',
      href: 'https://www.beeches-farmhouse.co.uk/self-catering-holiday-cottages/',
      cta: 'View cottages',
      image: '/media/hero-cottage-clean.jpg',
      alt: 'Beeches Farmhouse self-catering cottage exterior',
    },
    {
      title: 'Self-contained ensuite rooms',
      detail:
        'Converted farmyard rooms for family, triple, double, twin or double stays. Each room includes a microwave, toaster, kettle, small fridge, crockery, cutlery and a table with chairs.',
      href: 'https://www.beeches-farmhouse.co.uk/bed-and-breakfast-ensuite-rooms/',
      cta: 'View rooms',
      image: '/media/potato-bedroom.jpg',
      alt: 'Double bedroom at Beeches Farmhouse',
    },
    {
      title: 'Large group stays',
      detail:
        'For celebrations and group trips, guests can book the cottages and ensuite rooms together to host groups of up to 30 people in the same countryside setting.',
      href: bookingUrl,
      cta: 'Plan a group stay',
      image: '/media/hero-cowbyre-clean.jpg',
      alt: 'Group getaway accommodation at Beeches Farmhouse',
    },
  ];

  protected readonly places: Place[] = [
    { name: 'Bath', note: 'A historic city break just 8 miles away.' },
    { name: 'Longleat', note: 'A family favourite within easy reach.' },
    { name: 'Stonehenge', note: 'A classic Wiltshire day trip.' },
    { name: 'Lacock', note: 'Village walks, film locations and old stone streets.' },
    { name: 'Castle Combe', note: 'One of the region\'s most photographed villages.' },
    { name: 'Chalfield Manor', note: 'Historic house and garden close to Bradford on Avon.' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeMenu();
  }
}
