const whatsappNumber = "2347030256988";

const whatsappUrl = (message: string) =>
	`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

const appointmentMessage =
	"Hello Beauty By Benny, I would like to book an appointment.";

const services = [
	{
		title: "Gel Nails",
		description: "Long-lasting colour and shine with a polished, salon-perfect finish.",
		category: "Nails",
		image: "/images/gel-nails.jpg",
	},
	{
		title: "Acrylics",
		description: "Custom acrylic nail styling designed for strength, elegance and impact.",
		category: "Nails",
		image: "/images/acrylics.jpg",
	},
	{
		title: "Press-on Nails",
		description: "Beautiful, statement-ready nail looks made for effortless occasions.",
		category: "Nails",
		image: "/images/press-on-nails.jpg",
	},
	{
		title: "Makeup",
		description: "Radiant, face-flattering makeup tailored to your features and occasion.",
		category: "Face",
		image: "https://images.pexels.com/photos/10698022/pexels-photo-10698022.jpeg?auto=compress&cs=tinysrgb&w=900",
	},
	{
		title: "Strip Lash Fixing",
		description: "Precise lash application for an eye-opening, softly glamorous finish.",
		category: "Lashes",
		image: "https://images.pexels.com/photos/3484306/pexels-photo-3484306.jpeg?auto=compress&cs=tinysrgb&w=900",
	},
	{
		title: "Brow Carving",
		description: "Clean, defined brows shaped to beautifully frame your face.",
		category: "Brows",
		image: "https://images.pexels.com/photos/12322982/pexels-photo-12322982.jpeg?auto=compress&cs=tinysrgb&w=900",
	},
];

const galleryImages = [
	"/images/gel-nails.jpg",
	"/images/acrylics.jpg",
	"/images/press-on-nails.jpg",
	"https://images.pexels.com/photos/2011414/pexels-photo-2011414.jpeg?auto=compress&cs=tinysrgb&w=900",
	"https://images.pexels.com/photos/3997386/pexels-photo-3997386.jpeg?auto=compress&cs=tinysrgb&w=900",
	"https://images.pexels.com/photos/1977292/pexels-photo-1977292.jpeg?auto=compress&cs=tinysrgb&w=900",
	"https://images.pexels.com/photos/10698022/pexels-photo-10698022.jpeg?auto=compress&cs=tinysrgb&w=900",
	"https://images.pexels.com/photos/38972247/pexels-photo-38972247.jpeg?auto=compress&cs=tinysrgb&w=900",
	"https://images.pexels.com/photos/5085560/pexels-photo-5085560.jpeg?auto=compress&cs=tinysrgb&w=900",
];

export default function Home() {
	return (
		<main className="min-h-screen overflow-hidden bg-[#FFF9F4] text-[#493631]">
			<header className="absolute top-0 z-20 w-full">
				<nav
					className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-6 sm:px-8 lg:px-10"
					aria-label="Main navigation"
				>
					<a
						href="#home"
						className="font-serif text-xl font-semibold tracking-[0.08em] sm:text-2xl"
					>
						BEAUTY BY BENNY
					</a>
					<div className="hidden items-center gap-8 text-[13px] font-medium md:flex">
						<a className="transition-opacity hover:opacity-60" href="#home">Home</a>
						<a className="transition-opacity hover:opacity-60" href="#services">Services</a>
						<a className="transition-opacity hover:opacity-60" href="#gallery">Gallery</a>
						<a className="transition-opacity hover:opacity-60" href="#about">About</a>
						<a className="transition-opacity hover:opacity-60" href="#contact">Contact</a>
					</div>
					<a
						href={whatsappUrl(appointmentMessage)}
						target="_blank"
						rel="noopener noreferrer"
						className="rounded-full border border-[#493631]/20 px-4 py-2 text-xs font-semibold transition-colors hover:bg-[#493631] hover:text-white"
					>
						Book
					</a>
				</nav>
			</header>

			<section
				id="home"
				className="relative min-h-[680px] overflow-hidden bg-[linear-gradient(135deg,#f9c5d8_0%,#fff4f7_48%,#f6dce3_100%)] pt-24 sm:min-h-[720px] lg:min-h-[760px]"
			>
				<div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-white/25 blur-2xl" />
				<div className="absolute bottom-[-120px] left-[-90px] h-72 w-72 rounded-full border border-black/10" />
				<div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:px-10 lg:py-16">
					<div className="relative z-10 max-w-xl">
						<p className="mb-5 text-xs font-semibold uppercase tracking-[0.32em]">Abuja · Enugu · Nigeria </p>
						<h1 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.86] tracking-[-0.06em] text-[#171011]">
							Beauty,<br /> beautifully <em className="font-light">yours.</em>
						</h1>
						<p className="mt-7 max-w-md text-base leading-7 text-[#493631]/75 sm:text-lg">
							Premium nail, makeup and brow artistry, tailored to make every appointment feel like your best look.
						</p>
						<a
							href={whatsappUrl(appointmentMessage)}
							target="_blank"
							rel="noopener noreferrer"
							className="mt-8 inline-flex min-h-14 items-center gap-8 rounded-full bg-[#171011] px-7 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#e83e87]"
						>
							Book an Appointment
							<span aria-hidden="true">→</span>
						</a>
					</div>

					<div className="relative mx-auto h-[420px] w-full max-w-[560px] sm:h-[500px] lg:h-[580px]">
						<div className="absolute bottom-0 right-0 h-[92%] w-[86%] overflow-hidden rounded-t-[230px] bg-[#e83e87] shadow-[0_30px_70px_rgba(90,30,55,0.18)]">
							<img
								src="https://images.pexels.com/photos/6809675/pexels-photo-6809675.jpeg?auto=compress&cs=tinysrgb&w=1000"
								alt="Elegant professional beauty portrait"
								className="h-full w-full object-cover object-center"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#8f1d50]/35 via-transparent to-transparent" />
						</div>
						<div className="absolute bottom-7 left-0 rounded-full border border-white/70 bg-white/80 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md">
							Beauty artistry
						</div>
					</div>
				</div>
			</section>

			<section
				id="services"
				className="bg-[#FFF9F4] px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
			>
				<div className="mx-auto max-w-[1240px]">
					<div className="mb-10 flex items-end justify-between sm:mb-14">
						<div>
							<p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]">Our expertise</p>
							<h2 className="font-serif text-4xl tracking-tight sm:text-5xl">Beauty services</h2>
						</div>
					</div>

					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{services.map((service) => (
							<article key={service.title} className="group overflow-hidden rounded-[3px] bg-[#f7dfe7]">
								<div className="relative aspect-[4/3] overflow-hidden">
									<img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
									<div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
									<span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em]">{service.category}</span>
								</div>
								<div className="p-6">
									<h3 className="font-serif text-2xl text-[#171011]">{service.title}</h3>
									<p className="mt-3 min-h-12 text-sm leading-6 text-[#493631]/70">{service.description}</p>
									<a href={whatsappUrl(`Hello Beauty By Benny, I would like to enquire about ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#171011] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#e83e87]">Enquire on WhatsApp</a>
								</div>
							</article>
						))}
					</div>
				</div>
			</section>

			<section
				id="gallery"
				className="bg-[#fff0f4] px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
			>
				<div className="mx-auto max-w-[1240px]">
					<div className="mb-10 sm:mb-14">
						<p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]">Beauty in focus</p>
						<h2 className="font-serif text-4xl tracking-tight sm:text-5xl">The gallery</h2>
					</div>
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
						{galleryImages.map((image, index) => (
							<div key={image} className={`relative overflow-hidden rounded-[3px] ${index === 0 || index === 5 ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
								<img src={image} alt={`Beauty work ${index + 1}`} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
							</div>
						))}
					</div>
				</div>
			</section>

			<section
				id="about"
				className="bg-[#F7E8E8] px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
			>
				<div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
					<div className="relative min-h-[430px] overflow-hidden rounded-t-[220px] bg-[#f1aeca]">
						<img src="https://images.pexels.com/photos/31141637/pexels-photo-31141637.jpeg?auto=compress&cs=tinysrgb&w=900" alt="Professional beauty artist portrait" className="absolute inset-0 h-full w-full object-cover" />
						<div className="absolute inset-0 bg-gradient-to-t from-[#171011]/35 to-transparent" />
					</div>
					<div className="max-w-xl">
						<p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]">About the artist</p>
						<h2 className="font-serif text-4xl leading-tight tracking-tight sm:text-6xl">Beauty with heart, detail and intention.</h2>
						<p className="mt-6 text-base leading-8 text-[#493631]/75">Beauty By Benny is a beauty service brand for women who want to feel polished, confident and completely themselves. Every appointment is approached with care, creativity and an eye for beautiful detail.</p>
						<p className="mt-4 text-base leading-8 text-[#493631]/75">Available for appointments in Abuja and Enugu State, Nigeria.</p>
					</div>
				</div>
			</section>

			<section
				id="contact"
				className="bg-[#FFF9F4] px-5 py-20 sm:px-8 sm:py-28 lg:px-10"
			>
				<div className="mx-auto max-w-[1240px]">
					<div className="grid items-center gap-10 rounded-[3px] bg-[linear-gradient(135deg,#f3a7c5,#f8dbe6)] px-6 py-12 sm:px-10 lg:grid-cols-[1fr_auto] lg:px-16 lg:py-16">
						<div>
							<p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em]">Appointments</p>
							<h2 className="max-w-2xl font-serif text-4xl leading-tight tracking-tight sm:text-6xl">Let’s create your look.</h2>
							<div className="mt-6 space-y-2 text-sm leading-7 text-[#493631]/80">
								<p>Instagram: <a href="https://instagram.com/_beautybybenny" target="_blank" rel="noopener noreferrer" className="font-semibold">@_beautybybenny</a></p>
								<p>Email: <a href="mailto:mbazibenita14@gmail.com" className="font-semibold">mbazibenita14@gmail.com</a></p>
								<p>Locations: Abuja and Enugu State, Nigeria</p>
							</div>
						</div>
						<a href={whatsappUrl(appointmentMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#171011] px-8 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#e83e87]">Book Appointment</a>
					</div>
				</div>
			</section>

			<footer className="border-t border-[#493631]/10 bg-[#FFF9F4] px-5 py-10 sm:px-8 lg:px-10">
				<div className="mx-auto max-w-[1240px]">
					<div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
						<a
							href="#home"
							className="font-serif text-xl font-semibold tracking-[0.08em] sm:text-2xl"
						>
							BEAUTY BY BENNY
						</a>
						<nav
							className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium"
							aria-label="Footer navigation"
						>
							<a href="#home" className="hover:opacity-60">Home</a>
							<a href="#services" className="hover:opacity-60">Services</a>
							<a href="#about" className="hover:opacity-60">About</a>
							<a href="#contact" className="hover:opacity-60">Contact</a>
							<a href="#gallery" className="hover:opacity-60">Gallery</a>
						</nav>
					</div>
					<div className="mt-8 flex flex-col gap-4 border-t border-[#493631]/10 pt-6 text-[11px] text-[#493631]/55 sm:flex-row sm:items-center sm:justify-between">
						<p>© 2025 Beauty By Benny.</p>
						<div className="flex gap-5">
							<a href="https://instagram.com/_beautybybenny" target="_blank" rel="noopener noreferrer" className="hover:text-[#493631]">Instagram</a>
							<a href="mailto:mbazibenita14@gmail.com" className="hover:text-[#493631]">Email</a>
						</div>
					</div>
				</div>
			</footer>
		</main>
	);
}
