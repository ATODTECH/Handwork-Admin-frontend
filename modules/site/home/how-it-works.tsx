import Image, { type StaticImageData } from "next/image";
import { work1, work2, work3, work4 } from "@/assets/site";
import { FeatureText } from "@/components/site/feature-text";

const steps = [
	{
		title: "Search for a service",
		description: "Browse through various artisans categories",
		image: work1,
	},
	{
		title: "Choose a skilled professional",
		description: "View artisan profile, reviews and ratings",
		image: work2,
	},
	{
		title: "Book and pay securely",
		description: "Schedule your services with confidence",
		image: work3,
	},
	{
		title: "Get the job done",
		description: "Sit back while the expert handles the work",
		image: work4,
	},
];

const StepCard = ({
	image,
	title,
	description,
}: {
	image: StaticImageData;
	title: string;
	description: string;
}) => (
	<div className="flex flex-col h-full p-3 border-[.5px] border-secondary-blue/10 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow duration-300">
		<div className="relative md:w-full aspect-square mb-6 overflow-hidden rounded-xl">
			<Image src={image} alt={title} className="object-cover w-full h-full" />
		</div>
		<FeatureText
			title={title}
			description={description}
			as="h4"
			className="grow gap-2"
		/>
	</div>
);

export const HowItWorks = () => (
	<section
		id="how-it-works"
		className="scroll-mt-24 w-full p-16 px-4 py-10 sm:px-6 xl:px-12 lg:mt-12"
	>
		<div className="flex flex-col my-16.25 sm:my-16.25">
			<h3 className="font-semibold text-center text-2xl 425xl:text-3xl sm:text-4xl lg:text-[2.75rem] text-secondary-orange mb-6.25">
				How It Works
			</h3>
			<div className="flex justify-center w-full py-6 sm:py-12 max-w-440 mx-auto">
				<div className="grid grid-cols-1 w-[90%] 425xl:w-[75%] sm:w-full sm:grid-cols-2 lg:grid-cols-4 gap-6">
					{steps.map((step) => (
						<StepCard key={step.title} {...step} />
					))}
				</div>
			</div>
		</div>
	</section>
);
