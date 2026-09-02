import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import { Button } from './ui/button'

const category = [
    "Frontend Developer",
    "Backend Developer",
    "FullStack Developer",
    "Graphic Designer",
    "Data Science",

]

const CategoryCarousel = () => {
    return (
        <div className="mx-auto max-w-5xl px-4 py-8">
            <Carousel className="w-full">
                <CarouselContent>
                    {category.map((cat) => (
                        <CarouselItem key={cat} className="md:basis-1/2 lg:basis-1/3">
                            <Button className="flex min-h-[120px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-lg font-semibold text-slate-700 shadow-sm">
                                {cat}
                            </Button>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
        </div>
    )
}

export default CategoryCarousel