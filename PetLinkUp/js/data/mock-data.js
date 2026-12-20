/* PetLinkUp — Shared Mock Data Contract */
window.PetLinkUpData = {
  users: [
    { id: 'usr-001', fullName: 'Sample Adopter One', email: 'adopter@petlinkup.demo', phone: '01700000001', role: 'Adopter', accountStatus: 'Approved', createdAt: '2026-10-01' },
    { id: 'usr-002', fullName: 'Happy Tails Shelter', email: 'shelter@petlinkup.demo', phone: '01700000002', role: 'Shelter Staff', accountStatus: 'Approved', createdAt: '2026-10-02' },
    { id: 'usr-003', fullName: 'Dr. Anika Rahman', email: 'vet@petlinkup.demo', phone: '01700000003', role: 'Veterinarian', accountStatus: 'Approved', createdAt: '2026-10-03' },
    { id: 'usr-004', fullName: 'Platform Admin', email: 'admin@petlinkup.demo', phone: '01700000004', role: 'Administrator', accountStatus: 'Approved', createdAt: '2026-10-01' },
    { id: 'usr-005', fullName: 'Safe Paws Shelter', email: 'shelter2@example.com', phone: '01700000005', role: 'Shelter Staff', accountStatus: 'Pending', createdAt: '2026-11-10' },
    { id: 'usr-006', fullName: 'Dr. Nusrat Jahan', email: 'vet3@example.com', phone: '01700000006', role: 'Veterinarian', accountStatus: 'Pending', createdAt: '2026-11-12' }
  ],
  pets: [
    {
      id: 'pet-001',
      name: 'Misty',
      species: 'Cat',
      breed: 'Grey Persian',
      age: '1 year',
      gender: 'Female',
      size: 'Medium',
      description: 'Calm and affectionate grey Persian cat who loves cozy rooms and gentle play.',
      healthStatus: 'Vaccinated and healthy',
      image: 'assets/images/pets/grey-persian-cat.jpg',
      shelterId: 'shelter-001',
      shelterName: 'Happy Tails Shelter',
      availabilityStatus: 'Available',
      createdAt: '2026-11-01'
    },
    {
      id: 'pet-002',
      name: 'Latte',
      species: 'Cat',
      breed: 'Persian Mix',
      age: '10 months',
      gender: 'Male',
      size: 'Small',
      description: 'Soft cream-colored fluffy cat who enjoys napping on warm rugs and meeting new people.',
      healthStatus: 'Vaccinated',
      image: 'assets/images/pets/cream-fluffy-cat.jpg',
      shelterId: 'shelter-001',
      shelterName: 'Happy Tails Shelter',
      availabilityStatus: 'Available',
      createdAt: '2026-11-05'
    },
    {
      id: 'pet-003',
      name: 'Patches',
      species: 'Cat',
      breed: 'Calico Shorthair',
      age: '2 years',
      gender: 'Female',
      size: 'Medium',
      description: 'Peaceful tricolor calico cat who loves fresh air and quiet afternoons.',
      healthStatus: 'Vaccinated & Spayed',
      image: 'assets/images/pets/calico-cat.jpg',
      shelterId: 'shelter-002',
      shelterName: 'Safe Paws Shelter',
      availabilityStatus: 'Available',
      createdAt: '2026-11-08'
    },
    {
      id: 'pet-004',
      name: 'Simba',
      species: 'Cat',
      breed: 'Tabby',
      age: '1.5 years',
      gender: 'Male',
      size: 'Medium',
      description: 'Playful and sleepy cream longhair who loves lounging on patterned carpets.',
      healthStatus: 'Vaccinated',
      image: 'assets/images/pets/yawning-cream-cat.jpg',
      shelterId: 'shelter-001',
      shelterName: 'Happy Tails Shelter',
      availabilityStatus: 'Pending Adoption',
      createdAt: '2026-11-10'
    },
    {
      id: 'pet-005',
      name: 'Snowbell',
      species: 'Cat',
      breed: 'Persian Mix',
      age: '8 months',
      gender: 'Female',
      size: 'Small',
      description: 'Bright-eyed fluffy white-cream kitten looking for a loving indoor home.',
      healthStatus: 'Dewormed & Vaccinated',
      image: 'assets/images/pets/fluffy-white-cat.jpg',
      shelterId: 'shelter-002',
      shelterName: 'Safe Paws Shelter',
      availabilityStatus: 'Available',
      createdAt: '2026-11-12'
    }
  ],
  veterinarians: [
    {
      id: 'vet-001',
      fullName: 'Dr. Anika Rahman',
      specialization: 'Small Animal Medicine',
      qualifications: 'DVM, MS (Veterinary Medicine)',
      clinicName: 'Green Paw Clinic',
      address: 'Sample Road, Dhaka',
      phone: '[sample phone]',
      email: 'vet1@example.com',
      availability: ['Sunday: 10:00 AM - 1:00 PM', 'Tuesday: 2:00 PM - 5:00 PM'],
      approvalStatus: 'Approved',
      profileImage: 'assets/images/general/placeholder-vet.svg'
    },
    {
      id: 'vet-002',
      fullName: 'Dr. Imran Hasan',
      specialization: 'Veterinary Surgery',
      qualifications: 'DVM, MRCVS (Sample)',
      clinicName: 'City Pet Care',
      address: 'Sample Avenue, Dhaka',
      phone: '[sample phone]',
      email: 'vet2@example.com',
      availability: ['Monday: 11:00 AM - 3:00 PM', 'Thursday: 4:00 PM - 7:00 PM'],
      approvalStatus: 'Approved',
      profileImage: 'assets/images/general/placeholder-vet.svg'
    },
    {
      id: 'vet-003',
      fullName: 'Dr. Nusrat Jahan',
      specialization: 'Dermatology',
      qualifications: 'DVM (Sample)',
      clinicName: 'Happy Whiskers Vet',
      address: 'Sample Lane, Dhaka',
      phone: '[sample phone]',
      email: 'vet3@example.com',
      availability: ['Wednesday: 10:00 AM - 1:00 PM'],
      approvalStatus: 'Pending',
      profileImage: 'assets/images/general/placeholder-vet.svg'
    }
  ],
  applications: [
    { id: 'app-001', petId: 'pet-001', petName: 'Misty', adopterId: 'usr-001', adopterName: 'Sample Adopter One', shelterId: 'shelter-001', shelterName: 'Happy Tails Shelter', submittedAt: '2026-12-01', message: 'Would love to adopt Misty.', status: 'Pending', reviewNote: '-' },
    { id: 'app-002', petId: 'pet-002', petName: 'Latte', adopterId: 'usr-001', adopterName: 'Sample Adopter One', shelterId: 'shelter-001', shelterName: 'Happy Tails Shelter', submittedAt: '2026-11-20', message: 'Quiet apartment ready.', status: 'Approved', reviewNote: 'Welcome to the family!' },
    { id: 'app-003', petId: 'pet-003', petName: 'Patches', adopterId: 'usr-001', adopterName: 'Sample Adopter One', shelterId: 'shelter-002', shelterName: 'Safe Paws Shelter', submittedAt: '2026-11-05', message: 'Interested in adoption.', status: 'Rejected', reviewNote: 'Not a suitable match.' }
  ],
  appointments: [
    { id: 'apt-001', adopterId: 'usr-001', adopterName: 'Sample Adopter One', veterinarianId: 'vet-001', vetName: 'Dr. Anika Rahman', petId: 'pet-001', petName: 'Misty', requestedDate: '2026-12-28', requestedTime: '10:30 AM', reason: 'Annual checkup', status: 'Approved', createdAt: '2026-12-10' },
    { id: 'apt-002', adopterId: 'usr-001', adopterName: 'Sample Adopter One', veterinarianId: 'vet-002', vetName: 'Dr. Imran Hasan', petId: 'pet-002', petName: 'Latte', requestedDate: '2026-12-30', requestedTime: '3:00 PM', reason: 'Minor injury check', status: 'Pending', createdAt: '2026-12-12' }
  ],
  articles: [
    {
      id: 'art-001',
      title: 'Your First Pet: Where to Begin?',
      category: 'Beginner Guide',
      summary: 'Preparing your home, gathering the basics and settling in with patience.',
      image: 'assets/images/articles/first-pet-kittens.jpg',
      slug: 'pages/article-first-pet.html'
    },
    {
      id: 'art-002',
      title: 'Everyday Pet Care Essentials',
      category: 'Daily Care',
      summary: 'Feeding, clean water, grooming, exercise and regular veterinary checkups.',
      image: 'assets/images/articles/pet-care-kittens.jpg',
      slug: 'pages/article-pet-care.html'
    }
  ]
};
