"use client";

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Target, Eye, Rocket, ShieldCheck, AreaChart, Zap } from 'lucide-react';
import Image from 'next/image';
import { useIntersectionObserver } from '@/hooks/use-intersection-observer';
import { cn } from '@/lib/utils';

const aboutText = `Established in 2022 and registered under MSME, Airwing Technologies is a precision engineering company focused on the manufacturing and machining of defense and aerospace products besdies special-purpose components.
Our leadership and team comprises of highly experienced and skilled in CNC field, dedicated quality control and tool room personal specialized in design and manufacturing of Aerospace components.
Our state of art 10,000+ Sqft epoxy floored facility is equipped with advanced CAD-CAM systems, dedicated quality offices. Our precision machines range up to 6000 X 2500 X 800 mm empowering high accuracy manufacturing wit unmatched quality, reliability and timely delivery. Our facility ensures secured material storage, safe material handling and identification by batch and grade.
We have a group of passionate CAM programmer, strict quality control management, state of art CAD-CAM system and highly precision CNC milling machines to take project from concept to completion with total efficiency.`;

const accordionItems = [
    {
        value: "item-1",
        title: "Our Mission",
        content: `To design and manufacture high-precision worldclass systems for defense, aerospace, and avionics,ensuring zero-defect quality and reliability.
        Committed to deliver innovative, technology-driven solutions that promote sustainable growth and global well-being.`,
        icon: <Eye className="w-5 h-5 text-accent" />
    },
    {
        value: "item-2",
        title: "Our Vision",
        content: `Guided by a spirit of innovation, we aspire to be a global leader in advanced engineering and manufacturing across industries.
        Trusted for excellence, we strive to set industry benchmarks, delivering sustainable, global solutions that enhance security, productivity, efficiency, while fostering shared success for employees and customers worldwide.`,
        icon: <Rocket className="w-5 h-5 text-accent" />
    },
    {
        value: "item-3",
        title: "Our Focus",
        content: `Design and manufacturing of high precision, export quality products in the aerospace industry.
            Supply of sub-assemblies and high precision components to global customers.
            Develop global compliant and cost optimized engineering applications item with a portable height gauge.`,
        icon: <Target className="w-5 h-5 text-accent" />
    },
    {
        value: "item-4",
        title: "Our Quality Policy",
        content: `An ISO 9001-2015 and AS 9001 D certified company.
            At Airwing Technologies, we are committed to customer satisfaction by timely delivering superior quality and reliable service. We continuously enhance our systems, adopt global standards, advanced technologies, refine our expertise to provide innovative and efficient solutions for evolving industry needs.`,
        icon: <ShieldCheck className="w-5 h-5 text-accent" />
    },
    {
        value: "item-5",
        title: "Our Facility",
        content: "We have 10,000 square feet of working area and we have good store and fitting facility, CAD-CAM quality and office and also we can handle customer raw material or component with care and identifying the batch and material grade and store in separate place.",
        icon: <AreaChart className="w-5 h-5 text-accent" />
    }
];

export default function About() {
    const [ref, isVisible] = useIntersectionObserver({ threshold: 0.15, triggerOnce: true });

    return (
        <section id="about" ref={ref} className="py-20 lg:py-32 bg-background overflow-hidden">
            <div className="container mx-auto px-4">
                <div className={cn("text-center mb-20 opacity-0", isVisible && "animate-fade-in-down")}>
                    <h2 className="text-4xl lg:text-5xl font-bold font-headline text-primary">Forging the Future of <span className="text-accent">Aerospace</span></h2>
                    <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                        Combining decades of experience with cutting-edge technology to deliver unparalleled precision and quality.
                    </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
                    <div className={cn("lg:col-span-7 xl:col-span-6 relative z-10 opacity-0", isVisible && "animate-fade-in-right animation-delay-200")}>
                         <div className="space-y-8">
                            <Card className="shadow-2xl border-2 border-primary/10 bg-background">
                                <CardHeader>
                                    <CardTitle className="font-headline text-3xl text-primary flex items-center gap-3">
                                      <Zap className="w-8 h-8 text-accent"/>
                                      About Airwing Technologies
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground whitespace-pre-line text-base leading-relaxed">{aboutText}</p>
                                </CardContent>
                            </Card>
                             <Accordion type="single" collapsible className="w-full bg-background p-4 rounded-lg shadow-2xl border-2 border-primary/10" defaultValue="item-1">
                                {accordionItems.map(item => (
                                    <AccordionItem key={item.value} value={item.value}>
                                        <AccordionTrigger className="font-headline text-lg hover:no-underline">
                                            <div className="flex items-center gap-3">
                                                {item.icon}
                                                {item.title}
                                            </div>
                                        </AccordionTrigger>
                                        <AccordionContent className="whitespace-pre-line text-muted-foreground pt-2 pl-8">
                                            {item.content}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))}
                             </Accordion>
                        </div>
                    </div>
                    <div className={cn("lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7 mt-12 lg:mt-0 opacity-0", isVisible && "animate-fade-in-left animation-delay-400")}>
                        <div className="relative h-[400px] lg:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl">
                          <Image 
                            src="/about.jpeg"
                            alt="Forging the Future of Aerospace"
                            fill
                            className="object-cover"
                          />
                           <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
