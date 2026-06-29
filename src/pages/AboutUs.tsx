import Icon from '../components/AppIcon';
import { CONTACT_INFO } from '../utils/staticConstants';

const AboutUs = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-background via-card to-muted">
            <section className="container mx-auto px-4 py-16 lg:py-24">
                {/* Header */}
                <header className="text-center mb-16">
                    <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">About MyChallan</h1>
                    {/* <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p> */}
                </header>

                {/* Main Content */}
                <div className="max-w-4xl mx-auto space-y-12">
                    {/* Intro Section */}
                    <section className="prose prose-lg max-w-none">
                        {/* <h2 className="text-2xl font-semibold text-slate-800 mb-4">Our Mission</h2>
                            <p className="text-slate-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
                            </p> */}
                        <p className="text-[23px] text-muted-foreground leading-relaxed">
                            We are an India-focused legal-tech and mobility support platform helping vehicle
                            owners discover, manage, and resolve traffic challans and on-road legal issues in a
                            transparent and hassle-free manner.
                            Traffic challans often go unnoticed, leading to penalties, legal complications, vehicle
                            impoundment, and disruption in daily mobility. Our platform bridges the gap between vehicle
                            owners and complex enforcement systems by offering a single window to track
                            challans across authorities and settle them with expert assistance.
                            We work with experienced legal partners and authorized service providers to ensure
                            accurate verification, compliant resolution, and timely updates at every stage of the
                            process.
                            Our mission is to simplify on-road legal compliance, reduce stress for vehicle owners,
                            and bring trust, transparency, and efficiency to challan management in India.
                        </p>

                    </section>

                    {/* Values Section */}
                    {/* <section>
                        <h2 className="text-2xl font-semibold text-slate-800 mb-6">Our Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                                <h3 className="text-lg font-semibold text-card-foreground mb-3">Integrity</h3>
                                <p className="text-muted-foreground">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.
                                </p>
                            </div>
                            <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                                <h3 className="text-lg font-semibold text-card-foreground mb-3">Innovation</h3>
                                <p className="text-muted-foreground">
                                    Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                                </p>
                            </div>
                            <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                                <h3 className="text-lg font-semibold text-card-foreground mb-3">Service</h3>
                                <p className="text-muted-foreground">
                                    Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                                </p>
                            </div>
                        </div>
                    </section> */}

                    {/* Story Section */}
                    {/* <section className="prose prose-lg max-w-none">
                        <h2 className="text-2xl font-semibold text-slate-800 mb-4">Our Story</h2>
                        <p className="text-slate-600 leading-relaxed">
                            At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.
                            Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.
                            Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.
                        </p>
                    </section> */}

                    {/* Contact CTA */}
                    {/* <section className="text-center bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-12 text-white">
                        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                        <p className="text-primary/20 mb-8 max-w-2xl mx-auto">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        </p>
                        <a
                            href={CONTACT_INFO.contactEmailHref}
                            className="inline-block bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-primary/5 transition-colors"
                        >
                            Contact Us
                        </a>
                    </section> */}
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
