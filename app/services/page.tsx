'use client'

import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { motion } from 'framer-motion'
import Image from 'next/image'

const services = [
    {
        title: 'Telecom Solutions',
        description: 'Advanced value-added services (VAS), messaging platforms, and telco-grade infrastructure solutions.',
        features: ['SMS Gateway', 'USSD Platforms', 'CRBT'],
        icon: '📡'
    },
    {
        title: 'Fintech & Payments',
        description: 'Secure, scalable, and seamless payment gateway integration and digital wallet solutions.',
        features: ['Payment Gateway', 'Digital Wallet', 'Remittance'],
        icon: '💳'
    },
    {
        title: 'Enterprise Software',
        description: 'Custom ERPs, HR management systems, and business automation tools tailored for your organization.',
        features: ['ERP Systems', 'HRM Software', 'Automation'],
        icon: '🏢'
    },
    {
        title: 'Cyber Security',
        description: 'Comprehensive security audits, penetration testing, and secure infrastructure design.',
        features: ['VAPT', 'Security Audit', 'Consultancy'],
        icon: '🔒'
    },
    {
        title: 'IoT & Smart Solutions',
        description: 'Connecting devices and data to create smarter businesses and smarter cities.',
        features: ['Smart Metering', 'Vehicle Tracking', 'Industrial IoT'],
        icon: '🌐'
    },
    {
        title: 'Media & Entertainment',
        description: 'Engaging content platforms, streaming services, and interactive media solutions.',
        features: ['OTT Platforms', 'Content Licensing', 'Streaming'],
        icon: '🎬'
    }
]

export default function Services() {
    useSmoothScroll()

    const services = [
        {
            title: 'Telecom Solutions',
            description: 'Advanced value-added services (VAS), messaging platforms, and telco-grade infrastructure solutions.',
            features: ['SMS Gateway', 'USSD Platforms', 'CRBT'],
            icon: '📡',
            image: '/images/news-1.jpg'
        },
        {
            title: 'Fintech & Payments',
            description: 'Secure, scalable, and seamless payment gateway integration and digital wallet solutions.',
            features: ['Payment Gateway', 'Digital Wallet', 'Remittance'],
            icon: '💳',
            image: '/images/milestone-2018.jpg'
        },
        {
            title: 'Enterprise Software',
            description: 'Custom ERPs, HR management systems, and business automation tools tailored for your organization.',
            features: ['ERP Systems', 'HRM Software', 'Automation'],
            icon: '🏢',
            image: '/images/milestone-2023.jpg'
        },
        {
            title: 'Cyber Security',
            description: 'Comprehensive security audits, penetration testing, and secure infrastructure design.',
            features: ['VAPT', 'Security Audit', 'Consultancy'],
            icon: '🔒',
            image: '/images/news-2.jpg'
        },
        {
            title: 'IoT & Smart Solutions',
            description: 'Connecting devices and data to create smarter businesses and smarter cities.',
            features: ['Smart Metering', 'Vehicle Tracking', 'Industrial IoT'],
            icon: '🌐',
            image: '/images/news-1.jpg'
        },
        {
            title: 'Media & Entertainment',
            description: 'Engaging content platforms, streaming services, and interactive media solutions.',
            features: ['OTT Platforms', 'Content Licensing', 'Streaming'],
            icon: '🎬',
            image: '/images/office-hero.jpg'
        }
    ]

    return (
        <main className="min-h-screen bg-white">
            <Header />

            {/* Hero */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-gray-900 to-blue-900 text-white">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-3xl" />
                </div>
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-normal mb-8"
                    >
                        Digital <span className="font-serif italic text-blue-400">Capabilities</span>
                    </motion.h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        We provide comprehensive digital services to help you navigate and thrive in the modern technological landscape.
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-12 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl font-normal text-gray-900 mb-6">Expertise that drives <br /><span className="font-serif italic text-blue-600">Business Growth</span></h2>
                            <p className="text-gray-600 text-lg leading-relaxed mb-6">
                                Our services are designed to address the unique challenges of modern enterprises.
                                From digital transformation to operational efficiency, we have the tools and expertise to help.
                            </p>
                            <button className="px-8 py-3 rounded-full border border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white transition-colors">
                                Consult Experts
                            </button>
                        </div>
                        <div className="md:w-1/2 relative h-[400px] w-full bg-gray-100 rounded-3xl overflow-hidden shadow-2xl">
                            <Image
                                src="/images/milestone-2015.jpg"
                                alt="Expert team collaborating"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-100 group flex flex-col"
                            >
                                <div className="relative h-48 w-full overflow-hidden">
                                    <Image
                                        src={service.image}
                                        alt={service.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                                </div>

                                <div className="p-8 flex flex-col flex-grow">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl">
                                            {service.icon}
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
                                    </div>

                                    <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                                        {service.description}
                                    </p>

                                    {/* Feature Tags */}
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {service.features.map((feature, fIndex) => (
                                            <span key={fIndex} className="px-3 py-1 bg-gray-100 text-xs font-semibold text-gray-600 rounded-full">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-[#1a1f3a] text-white">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-4xl md:text-5xl font-normal mb-8">Ready to transform your business?</h2>
                    <button className="px-10 py-4 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
                        Get a Quote
                    </button>
                </div>
            </section>

            <Footer />
        </main>
    )
}
