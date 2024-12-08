import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // const user = await prisma.user.create({
  //   data: {
  //     email: 'stages@ormfall.com',
  //     password: '123343'
  //   }
  // })
  // console.log('user Created', user)

  // const course = await prisma.course.create({
  //   data: {
  //     title: 'Digital marketing',
  //     description: 'A good digital marketer made that',
  //     price: 19.99,
  //     imageLink: 'https://google.com',
  //     published: true
  //   }
  // })
  // console.log('course Created', course)

  // const purchase = await prisma.purchase.create({
  //   data: {
  //     userId: user.id,
  //     courseId: course.id
  //   }
  // })
  // console.log('purchased course', purchase)

  // const userWithCourse = await prisma.user.findUnique({
  //   where: { id: '68a9869a92e764bd76a2e375' },
  //   include: {
  //     purchases: {
  //       include: { Course: true }
  //     }
  //   }
  // })
  // console.log(userWithCourse?.purchases.map(p => p.Course))

  const courseWithUsers = await prisma.course.findUnique({
    where: { id: '68a9869a92e764bd76a2e376' }, //here is course.id
    include: {
      purchases: {
        include: { User: true }
      }
    }
  })
  console.log(courseWithUsers?.purchases.map(p => p.User))
}

main()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect()
  })
