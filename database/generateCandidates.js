import { faker } from '@faker-js/faker';
import fs from 'fs';

let sql = "INSERT INTO candidates (name, experience, skills) VALUES\n";

for (let i = 0; i < 40; i++){
    const name = faker.person.fullName();
    const experience = faker.number.int({min: 2, max: 15});
    const skills = faker.helpers.arrayElements(
        [
            'Safety',
            'Recycling',
            'Team Management',
            'Sustainability',
            'Operations',
            'Crisis Handling'
        ],3).join(', ');
        sql += `('${name}', ${experience}, '${skills}')${i < 39 ? ',' : ';'}\n`;
    }
fs.writeFileSync('faker_seed.sql', sql);
console.log("faker_seed.sql file generated successfully");9   