import { Tour, User, Review, TourDate } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Анна Петрова',
    email: 'anna@example.com',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 4.8,
    reviewsCount: 23,
    bio: 'Люблю путешествовать по горам и открывать новые места',
    location: 'Москва',
    joinedDate: '2023-01-15',
    verified: true
  },
  {
    id: '2',
    name: 'Дмитрий Сидоров',
    email: 'dmitry@example.com',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 4.6,
    reviewsCount: 18,
    bio: 'Опытный путешественник и фотограф',
    location: 'Санкт-Петербург',
    joinedDate: '2022-08-22',
    verified: true
  }
];

const mockTourDates: { [tourId: string]: TourDate[] } = {
  '1': [
    {
      id: '1-1',
      startDate: '2024-06-15',
      endDate: '2024-06-22',
      maxParticipants: 8,
      currentParticipants: 4,
      price: 25000,
      status: 'available',
      participants: [
        mockUsers[0],
        mockUsers[1],
        {
          id: '3',
          name: 'Елена Смирнова',
          email: 'elena@example.com',
          avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.7,
          reviewsCount: 15,
          bio: 'Фотограф и путешественник',
          location: 'Екатеринбург',
          joinedDate: '2023-03-10',
          verified: true
        },
        {
          id: '4',
          name: 'Алексей Козлов',
          email: 'alexey@example.com',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.5,
          reviewsCount: 12,
          bio: 'Любитель активного отдыха',
          location: 'Новосибирск',
          joinedDate: '2023-05-20',
          verified: false
        }
      ]
    },
    {
      id: '1-2',
      startDate: '2024-07-20',
      endDate: '2024-07-27',
      maxParticipants: 8,
      currentParticipants: 6,
      price: 27000,
      status: 'available',
      participants: [
        mockUsers[1],
        {
          id: '5',
          name: 'Мария Волкова',
          email: 'maria@example.com',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.9,
          reviewsCount: 28,
          bio: 'Гид и организатор походов',
          location: 'Казань',
          joinedDate: '2022-11-15',
          verified: true
        },
        {
          id: '6',
          name: 'Игорь Петров',
          email: 'igor@example.com',
          avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.3,
          reviewsCount: 8,
          bio: 'Начинающий путешественник',
          location: 'Ростов-на-Дону',
          joinedDate: '2023-08-05',
          verified: false
        },
        {
          id: '7',
          name: 'Ольга Николаева',
          email: 'olga@example.com',
          avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.6,
          reviewsCount: 19,
          bio: 'Блогер и путешественник',
          location: 'Краснодар',
          joinedDate: '2023-01-28',
          verified: true
        },
        {
          id: '8',
          name: 'Сергей Морозов',
          email: 'sergey@example.com',
          avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.4,
          reviewsCount: 11,
          bio: 'Фотограф природы',
          location: 'Воронеж',
          joinedDate: '2023-04-12',
          verified: false
        },
        {
          id: '9',
          name: 'Татьяна Белова',
          email: 'tatiana@example.com',
          avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.8,
          reviewsCount: 22,
          bio: 'Инструктор по туризму',
          location: 'Самара',
          joinedDate: '2022-09-18',
          verified: true
        }
      ]
    },
    {
      id: '1-3',
      startDate: '2024-08-10',
      endDate: '2024-08-17',
      maxParticipants: 8,
      currentParticipants: 8,
      price: 25000,
      status: 'full',
      participants: [
        mockUsers[0],
        mockUsers[1],
        {
          id: '10',
          name: 'Владимир Соколов',
          email: 'vladimir@example.com',
          avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.7,
          reviewsCount: 16,
          bio: 'Опытный турист',
          location: 'Уфа',
          joinedDate: '2022-12-03',
          verified: true
        },
        {
          id: '11',
          name: 'Наталья Федорова',
          email: 'natalia@example.com',
          avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.5,
          reviewsCount: 13,
          bio: 'Любитель горных походов',
          location: 'Челябинск',
          joinedDate: '2023-02-14',
          verified: false
        },
        {
          id: '12',
          name: 'Андрей Кузнецов',
          email: 'andrey@example.com',
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.9,
          reviewsCount: 31,
          bio: 'Профессиональный гид',
          location: 'Пермь',
          joinedDate: '2022-06-20',
          verified: true
        },
        {
          id: '13',
          name: 'Юлия Романова',
          email: 'julia@example.com',
          avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.6,
          reviewsCount: 18,
          bio: 'Блогер о путешествиях',
          location: 'Тюмень',
          joinedDate: '2023-07-08',
          verified: true
        },
        {
          id: '14',
          name: 'Максим Орлов',
          email: 'maxim@example.com',
          avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.4,
          reviewsCount: 9,
          bio: 'Фотограф-путешественник',
          location: 'Омск',
          joinedDate: '2023-09-25',
          verified: false
        },
        {
          id: '15',
          name: 'Светлана Павлова',
          email: 'svetlana@example.com',
          avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.8,
          reviewsCount: 25,
          bio: 'Инструктор по альпинизму',
          location: 'Иркутск',
          joinedDate: '2022-10-12',
          verified: true
        }
      ]
    }
  ],
  '2': [
    {
      id: '2-1',
      startDate: '2024-07-10',
      endDate: '2024-07-20',
      maxParticipants: 12,
      currentParticipants: 7,
      price: 45000,
      status: 'available',
      participants: [
        mockUsers[0],
        mockUsers[1],
        {
          id: '16',
          name: 'Дмитрий Лебедев',
          email: 'dmitry2@example.com',
          avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.7,
          reviewsCount: 20,
          bio: 'Горный гид',
          location: 'Барнаул',
          joinedDate: '2022-05-15',
          verified: true
        },
        {
          id: '17',
          name: 'Екатерина Зайцева',
          email: 'ekaterina@example.com',
          avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.5,
          reviewsCount: 14,
          bio: 'Любитель экстрима',
          location: 'Горно-Алтайск',
          joinedDate: '2023-03-22',
          verified: false
        },
        {
          id: '18',
          name: 'Роман Васильев',
          email: 'roman@example.com',
          avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.6,
          reviewsCount: 17,
          bio: 'Фотограф дикой природы',
          location: 'Кемерово',
          joinedDate: '2022-11-08',
          verified: true
        },
        {
          id: '19',
          name: 'Анастасия Попова',
          email: 'anastasia@example.com',
          avatar: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.8,
          reviewsCount: 23,
          bio: 'Инструктор по скалолазанию',
          location: 'Томск',
          joinedDate: '2022-08-14',
          verified: true
        },
        {
          id: '20',
          name: 'Павел Михайлов',
          email: 'pavel@example.com',
          avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.4,
          reviewsCount: 10,
          bio: 'Начинающий альпинист',
          location: 'Красноярск',
          joinedDate: '2023-06-30',
          verified: false
        }
      ]
    },
    {
      id: '2-2',
      startDate: '2024-08-15',
      endDate: '2024-08-25',
      maxParticipants: 12,
      currentParticipants: 3,
      price: 48000,
      status: 'available',
      participants: [
        {
          id: '21',
          name: 'Виктор Новиков',
          email: 'viktor@example.com',
          avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.9,
          reviewsCount: 35,
          bio: 'Профессиональный горный гид',
          location: 'Бийск',
          joinedDate: '2021-12-10',
          verified: true
        },
        {
          id: '22',
          name: 'Ирина Сергеева',
          email: 'irina@example.com',
          avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.6,
          reviewsCount: 16,
          bio: 'Геолог и путешественник',
          location: 'Абакан',
          joinedDate: '2023-01-05',
          verified: true
        },
        {
          id: '23',
          name: 'Артем Жуков',
          email: 'artem@example.com',
          avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.3,
          reviewsCount: 7,
          bio: 'Студент, любитель гор',
          location: 'Новокузнецк',
          joinedDate: '2023-10-18',
          verified: false
        }
      ]
    }
  ],
  '3': [
    {
      id: '3-1',
      startDate: '2024-02-14',
      endDate: '2024-02-21',
      maxParticipants: 10,
      currentParticipants: 8,
      price: 38000,
      status: 'available',
      participants: [
        mockUsers[0],
        {
          id: '24',
          name: 'Константин Белов',
          email: 'konstantin@example.com',
          avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.7,
          reviewsCount: 21,
          bio: 'Фотограф зимних пейзажей',
          location: 'Иркутск',
          joinedDate: '2022-07-25',
          verified: true
        },
        {
          id: '25',
          name: 'Валентина Крылова',
          email: 'valentina@example.com',
          avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.5,
          reviewsCount: 13,
          bio: 'Биолог, изучаю байкальскую фауну',
          location: 'Улан-Удэ',
          joinedDate: '2023-04-03',
          verified: true
        },
        {
          id: '26',
          name: 'Григорий Соловьев',
          email: 'grigory@example.com',
          avatar: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.8,
          reviewsCount: 27,
          bio: 'Гид по Байкалу',
          location: 'Листвянка',
          joinedDate: '2022-03-12',
          verified: true
        },
        {
          id: '27',
          name: 'Лариса Комарова',
          email: 'larisa@example.com',
          avatar: 'https://images.pexels.com/photos/1102341/pexels-photo-1102341.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.4,
          reviewsCount: 11,
          bio: 'Журналист, пишу о путешествиях',
          location: 'Ангарск',
          joinedDate: '2023-08-17',
          verified: false
        },
        {
          id: '28',
          name: 'Федор Макаров',
          email: 'fedor@example.com',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.6,
          reviewsCount: 18,
          bio: 'Инструктор по зимнему туризму',
          location: 'Братск',
          joinedDate: '2022-12-28',
          verified: true
        },
        {
          id: '29',
          name: 'Алла Степанова',
          email: 'alla@example.com',
          avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.9,
          reviewsCount: 32,
          bio: 'Профессиональный фотограф',
          location: 'Северобайкальск',
          joinedDate: '2021-11-15',
          verified: true
        },
        {
          id: '30',
          name: 'Олег Тихонов',
          email: 'oleg@example.com',
          avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.3,
          reviewsCount: 8,
          bio: 'Любитель зимней рыбалки',
          location: 'Слюдянка',
          joinedDate: '2023-09-05',
          verified: false
        }
      ]
    },
    {
      id: '3-2',
      startDate: '2024-03-10',
      endDate: '2024-03-17',
      maxParticipants: 10,
      currentParticipants: 5,
      price: 35000,
      status: 'available',
      participants: [
        mockUsers[1],
        {
          id: '31',
          name: 'Нина Захарова',
          email: 'nina@example.com',
          avatar: 'https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.7,
          reviewsCount: 19,
          bio: 'Этнограф, изучаю культуру Сибири',
          location: 'Усть-Ордынский',
          joinedDate: '2022-09-30',
          verified: true
        },
        {
          id: '32',
          name: 'Станислав Морозов',
          email: 'stanislav@example.com',
          avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.5,
          reviewsCount: 12,
          bio: 'Геофизик, работаю на Байкале',
          location: 'Байкальск',
          joinedDate: '2023-02-20',
          verified: true
        },
        {
          id: '33',
          name: 'Вера Антонова',
          email: 'vera@example.com',
          avatar: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.8,
          reviewsCount: 24,
          bio: 'Художник, рисую пейзажи Байкала',
          location: 'Хужир',
          joinedDate: '2022-06-08',
          verified: true
        },
        {
          id: '34',
          name: 'Денис Волков',
          email: 'denis@example.com',
          avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150',
          rating: 4.4,
          reviewsCount: 9,
          bio: 'Студент-биолог',
          location: 'Шелехов',
          joinedDate: '2023-11-12',
          verified: false
        }
      ]
    }
  ]
};

export const mockTours: Tour[] = [
  {
    id: '1',
    title: 'Поход в Карелию: озера и водопады',
    description: 'Незабываемое путешествие по красивейшим местам Карелии. Посетим живописные озера, мощные водопады и насладимся северной природой.',
    destination: 'Карелия, Россия',
    dates: mockTourDates['1'],
    price: 25000,
    currency: 'RUB',
    maxParticipants: 8,
    organizer: mockUsers[0],
    images: [
      'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1578662/pexels-photo-1578662.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    tags: ['природа', 'пешие походы', 'озера', 'водопады'],
    difficulty: 'medium',
    transport: ['автобус', 'пешком'],
    accommodation: ['палатки', 'гостевые дома'],
    meals: true,
    createdAt: '2024-01-10'
  },
  {
    id: '2',
    title: 'Исследование Алтая: горы и степи',
    description: 'Приключенческий тур по Горному Алтаю с посещением высокогорных озер, древних петроглифов и знакомством с местной культурой.',
    destination: 'Алтай, Россия',
    dates: mockTourDates['2'],
    price: 45000,
    currency: 'RUB',
    maxParticipants: 12,
    organizer: mockUsers[1],
    images: [
      'https://images.pexels.com/photos/1562058/pexels-photo-1562058.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    tags: ['горы', 'приключения', 'культура', 'фотография'],
    difficulty: 'hard',
    transport: ['внедорожник', 'пешком', 'лошади'],
    accommodation: ['палатки', 'юрты'],
    meals: true,
    createdAt: '2024-01-15'
  },
  {
    id: '3',
    title: 'Байкал зимой: ледяная сказка',
    description: 'Уникальная возможность увидеть замерзшее озеро Байкал, прозрачный лед, ледяные гроты и северное сияние.',
    destination: 'Озеро Байкал, Россия',
    dates: mockTourDates['3'],
    price: 38000,
    currency: 'RUB',
    maxParticipants: 10,
    organizer: mockUsers[0],
    images: [
      'https://images.pexels.com/photos/1535162/pexels-photo-1535162.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1624496/pexels-photo-1624496.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    tags: ['зима', 'лед', 'байкал', 'фотография'],
    difficulty: 'medium',
    transport: ['поезд', 'автобус'],
    accommodation: ['гостиницы', 'турбазы'],
    meals: true,
    createdAt: '2023-12-05'
  }
];

export const mockReviews: Review[] = [
  {
    id: '1',
    author: mockUsers[1],
    targetUser: mockUsers[0],
    tourId: '1',
    rating: 5,
    comment: 'Отличный организатор! Анна продумала все до мелочей, поездка прошла просто замечательно.',
    createdAt: '2024-01-20'
  },
  {
    id: '2',
    author: mockUsers[0],
    targetUser: mockUsers[1],
    tourId: '2',
    rating: 4,
    comment: 'Дмитрий - опытный путешественник, было интересно и безопасно. Рекомендую!',
    createdAt: '2024-01-25'
  }
];