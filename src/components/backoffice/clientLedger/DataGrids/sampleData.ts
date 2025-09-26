const firstNames = ['James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda', 'William', 'Elizabeth'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez'];
const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose'];
const countries = ['USA', 'Canada', 'UK', 'Australia', 'Germany', 'France', 'Spain', 'Italy', 'Japan', 'Brazil'];
const occupations = ['Engineer', 'Teacher', 'Doctor', 'Designer', 'Developer', 'Manager', 'Analyst', 'Consultant', 'Artist', 'Scientist'];

const getRandomElement = (array: string[]) => array[Math.floor(Math.random() * array.length)];

export const generateRows = (count: number) => {
    return Array.from({ length: count }, (_, index) => {
        const firstName = getRandomElement(firstNames);
        const lastName = getRandomElement(lastNames);

        return {
            id: index + 1,
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
            age: Math.floor(Math.random() * 40) + 20,
            city: getRandomElement(cities),
            country: getRandomElement(countries),
            occupation: getRandomElement(occupations),
            salary: Math.floor(Math.random() * 100000) + 30000,
        };
    });
};
