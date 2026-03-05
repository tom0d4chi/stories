import type { User } from '../types/User.ts'

import { faker } from "@faker-js/faker";
import { ref, onMounted, type Ref } from 'vue'

export function useFriends(){
    const friends: Ref<User[]> = ref([])

    function generateFriends(): void {
        for(let i = 0; i < 20; i++) {
            friends.value.push({
                uuid: faker.string.uuid(),
                avatar: faker.image.personPortrait({
                    size: 256
                }),
                handle: faker.internet.username(),
                story: Array.from({ length: faker.number.int({ min: 0, max: 5 }) }, () => ({
                    image: faker.image.urlPicsumPhotos({
                        height: 1920,
                        width: 1080,
                        blur: 0
                    }),
                    duration: faker.number.int({ min: 3, max: 10 }),
                })),
            })
        }
    }

    onMounted(() => {
        generateFriends()
    })

    return { friends }
}

