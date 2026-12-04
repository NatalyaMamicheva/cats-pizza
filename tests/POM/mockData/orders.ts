export const oneOrder = {
  orders: [
    {
      id: 'order-11',
      ownerType: 'user',
      ownerId: 'user-2',
      userId: 'user-2',
      guestSessionId: null,
      items: [
        {
          id: 'cat-1',
          name: 'Маргарита',
          basePrice: 3500,
          price: 3500,
          options: {
            furType: 'Средняя',
            activityLevel: 'Игровой',
            extras: [],
          },
          quantity: 1,
        },
      ],
      totalPrice: 3500,
      customer: {
        city: 'с',
        street: 'с',
        house: '22',
        apartment: '2',
        comment: '',
        payment: 'card',
      },
      createdAt: '2026-12-04T10:20:02.332Z',
    },
  ],
};

export const emptyOrders = {
  orders: [],
};
