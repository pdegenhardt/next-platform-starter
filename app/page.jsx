import { NewsletterSignup } from 'components/newsletter-signup';

const features = [
    {
        title: 'Expert Analysis',
        description: 'Our team of seasoned analysts delivers in-depth research on high-potential stocks before they hit the mainstream radar.',
        icon: '📊'
    },
    {
        title: 'Weekly Stock Picks',
        description: 'Receive carefully curated stock recommendations every week, complete with entry points, targets, and risk assessments.',
        icon: '🎯'
    },
    {
        title: 'Market Insights',
        description: 'Stay ahead of market trends with our timely analysis of economic indicators, sector rotations, and emerging opportunities.',
        icon: '📈'
    },
    {
        title: 'Risk Management',
        description: 'Learn proven strategies to protect your portfolio and maximize returns while minimizing downside exposure.',
        icon: '🛡️'
    }
];

const testimonials = [
    {
        quote: "The stock picks have been consistently solid. I've seen a 40% improvement in my portfolio since subscribing.",
        author: 'Michael R.',
        role: 'Retail Investor'
    },
    {
        quote: "Finally, a newsletter that cuts through the noise. The analysis is thorough and the recommendations are actionable.",
        author: 'Sarah K.',
        role: 'Day Trader'
    },
    {
        quote: "Worth every penny. The weekly insights have completely transformed how I approach stock selection.",
        author: 'David L.',
        role: 'Long-term Investor'
    }
];

export default function Page() {
    return (
        <div className="flex flex-col gap-16 sm:gap-24">
            {/* Hero Section */}
            <section className="text-center pt-8 sm:pt-16">
                <p className="text-primary font-semibold mb-4 tracking-wide uppercase text-sm">Join 10,000+ Smart Investors</p>
                <h1 className="mb-6 text-4xl sm:text-5xl lg:text-6xl">
                    Stock Picks That <span className="text-primary">Outperform</span>
                </h1>
                <p className="mb-8 text-lg sm:text-xl text-neutral-300 max-w-2xl mx-auto">
                    Get weekly stock recommendations backed by deep research and proven analysis.
                    Join thousands of investors who are beating the market.
                </p>
                <div className="flex justify-center">
                    <NewsletterSignup />
                </div>
                <p className="mt-4 text-sm text-neutral-400">Free to subscribe. Unsubscribe anytime.</p>
            </section>

            {/* Features Section */}
            <section id="features">
                <h2 className="text-center mb-12">Why Investors Choose Us</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-neutral-900/50 rounded-lg p-6 border border-neutral-800">
                            <span className="text-3xl mb-4 block">{feature.icon}</span>
                            <h3 className="mb-2">{feature.title}</h3>
                            <p className="text-neutral-300">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="bg-neutral-900/30 rounded-xl p-8 sm:p-12">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                    <div>
                        <p className="text-4xl sm:text-5xl font-bold text-primary mb-2">73%</p>
                        <p className="text-neutral-300">Win Rate on Picks</p>
                    </div>
                    <div>
                        <p className="text-4xl sm:text-5xl font-bold text-primary mb-2">10K+</p>
                        <p className="text-neutral-300">Active Subscribers</p>
                    </div>
                    <div>
                        <p className="text-4xl sm:text-5xl font-bold text-primary mb-2">5 Years</p>
                        <p className="text-neutral-300">Track Record</p>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials">
                <h2 className="text-center mb-12">What Our Subscribers Say</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-neutral-900/50 rounded-lg p-6 border border-neutral-800">
                            <p className="text-neutral-300 mb-4 italic">"{testimonial.quote}"</p>
                            <div>
                                <p className="font-semibold">{testimonial.author}</p>
                                <p className="text-sm text-neutral-400">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section id="subscribe" className="text-center bg-gradient-to-r from-secondary/30 to-primary/20 rounded-xl p-8 sm:p-12">
                <h2 className="mb-4">Ready to Start Winning?</h2>
                <p className="text-lg text-neutral-300 mb-8 max-w-xl mx-auto">
                    Join our newsletter today and get your first stock pick delivered to your inbox this week.
                </p>
                <div className="flex justify-center">
                    <NewsletterSignup />
                </div>
            </section>

            {/* Disclaimer */}
            <section className="text-center text-sm text-neutral-500 border-t border-neutral-800 pt-8">
                <p>
                    Disclaimer: Past performance does not guarantee future results.
                    Stock investing involves risk, including potential loss of principal.
                    Always do your own research before making investment decisions.
                </p>
            </section>
        </div>
    );
}
