export type Service = {
	index: string;
	title: string;
	slug: string;
	lead: string;
	description: string;
	image: string;
	priceFrom: string;
	priceLead: string;
	duration: string;
	outcomes: string[];
	included: string[];
	priceOptions: {
		title: string;
		price: string;
		description: string;
		items: string[];
		featured?: boolean;
	}[];
	process: { number: string; title: string; text: string }[];
	beforeImage?: string;
	afterImage?: string;
	comparisonCaption: string;
	faqs: Faq[];
	seoTitle: string;
	seoDescription: string;
};

export type CmsService = Pick<Service, "title"> & Partial<Service>;

export type Program = {
	id: string;
	number: string;
	tab: string;
	title: string;
	items: string[];
};

export type Promotion = {
	layout: "first" | "hours" | "return" | "fleet" | "cashback";
	label?: string;
	value?: string;
	title: string;
	description: string;
	permanent: boolean;
	validUntil?: string;
	details?: { label: string; value: string }[];
	ctaText: string;
	whatsappMessage?: string;
};

export type Faq = { question: string; answer: string };

export const defaultSettings = {
	siteName: "BleskOFF",
	seoTitle: "BleskOFF — детейлинг и мойка в Санкт-Петербурге",
	seoDescription: "Премиальный детейлинг, полировка, защитная плёнка, химчистка и мойка автомобиля в Московском районе Санкт-Петербурга.",
	canonicalUrl: "https://blesk-off.ru/",
	ogImage: "/images/gallery-1.jpg",
	noIndex: false,
	phone: "+7 (812) 214-86-16",
	phoneHref: "+78122148616",
	whatsapp: "79812602735",
	email: "info@blesk-off.ru",
	address: "ул. Типанова, 23 к.2 · паркинг −1",
	workingHours: "Ежедневно, 9:00–21:00",
	bookingUrl: "https://online.rocketwash.me/?id=107920",
	mapsUrl: "https://yandex.ru/maps/?rtext=~59.851322%2C30.318243",
	geo: { latitude: 59.851322, longitude: 30.318243 },
	telegramUrl: "https://t.me/bleskOFF_DS",
	vkUrl: "https://vk.com/bleskoff_detailing?from=groups",
	dzenUrl: "https://dzen.ru/bleskoff_detailing",
};

export const defaultHomepage = {
	eyebrow: "Московский район · Санкт-Петербург",
	title: "Детейлинг и мойка",
	accent: "без лишнего",
	lead: "Бережно восстанавливаем и защищаем автомобиль. Объясняем каждый этап, фиксируем стоимость и отвечаем за результат.",
	image: "/images/gallery-1.jpg",
	primaryCtaLabel: "Рассчитать стоимость",
};

const defaultServiceProcess = [
	{ number: "01", title: "Осмотр", text: "Оцениваем состояние автомобиля, уточняем задачу и фиксируем исходные дефекты." },
	{ number: "02", title: "Согласование", text: "Объясняем варианты, заранее фиксируем состав работ, стоимость и срок." },
	{ number: "03", title: "Работа", text: "Выполняем услугу по регламенту и контролируем результат на каждом этапе." },
	{ number: "04", title: "Выдача", text: "Показываем результат, даём рекомендации по уходу и отвечаем на вопросы." },
];

const defaultServiceFaqs: Faq[] = [
	{ question: "От чего зависит точная стоимость?", answer: "От размера автомобиля, состояния поверхностей и выбранного объёма работ. До начала мы проводим осмотр и фиксируем итоговую сумму." },
	{ question: "Цена может измениться в процессе?", answer: "Без вашего согласования — нет. Если обнаружится скрытая проблема, сначала покажем её, объясним варианты и только после вашего решения продолжим работу." },
	{ question: "Сколько времени автомобиль будет в студии?", answer: "Срок зависит от состояния и состава работ. Ориентир указан на странице, а точное время мы подтверждаем после осмотра." },
];

export const defaultServices: Service[] = [
	{
		index: "01",
		title: "Полировка кузова",
		slug: "polirovka-kuzova",
		lead: "Вернуть глубину цвета.",
		description: "Убираем паутину, мелкие царапины, голограммы и тусклость лака без лишнего вмешательства.",
		image: "/images/service-polish.jpg",
		priceFrom: "от 12 000 ₽",
		priceLead: "Финальная стоимость зависит от размера кузова, твёрдости лака и глубины дефектов.",
		duration: "1–2 дня",
		outcomes: ["Глубокий ровный блеск без голограмм", "Менее заметные царапины и следы моек", "Подготовленная поверхность для защиты"],
		included: ["Детейлинг-мойка и химическая очистка кузова", "Осмотр ЛКП и подбор безопасной технологии", "Коррекция лака в согласованное количество этапов", "Финишная очистка и защитная консервация"],
		priceOptions: [
			{ title: "Лёгкая коррекция", price: "от 12 000 ₽", description: "Для свежего блеска и удаления лёгких следов эксплуатации.", items: ["Антиголограммная полировка", "Лёгкая коррекция паутины", "Защитный состав"] },
			{ title: "Восстановительная", price: "после осмотра", description: "Для заметной паутины, матовости и локальных дефектов.", items: ["Несколько этапов коррекции", "Контроль под проявочным светом", "Финишная защита"], featured: true },
			{ title: "Глубокая", price: "индивидуально", description: "Для сложного ЛКП и максимальной безопасной коррекции.", items: ["Детальная диагностика", "Многоэтапная обработка", "Фотоотчёт ключевых этапов"] },
		],
		process: defaultServiceProcess,
		comparisonCaption: "Иллюстрация визуального эффекта. Реальная степень коррекции зависит от состояния и толщины лакокрасочного покрытия.",
		faqs: defaultServiceFaqs,
		seoTitle: "Полировка кузова автомобиля в Санкт-Петербурге — BleskOFF",
		seoDescription: "Профессиональная полировка кузова в Санкт-Петербурге: удаление паутины, голограмм и мелких царапин. Стоимость от 12 000 ₽.",
	},
	{
		index: "02",
		title: "Защитная плёнка",
		slug: "zashchitnaya-plenka",
		lead: "Защитить зоны риска.",
		description: "Сохраняем кузов от сколов, пескоструя и реагентов без изменения внешнего вида.",
		image: "/images/service-film.jpg",
		priceFrom: "от 150 000 ₽",
		priceLead: "Указан ориентир для комплексной защиты. Локальные зоны и полный кузов рассчитываются после замеров.",
		duration: "от 2 дней",
		outcomes: ["Защита от сколов и дорожного абразива", "Незаметные края и аккуратные подвороты", "Сохранение заводского цвета и блеска"],
		included: ["Осмотр и подготовка кузова", "Раскрой плёнки под выбранные зоны", "Оклейка с контролем кромок и стыков", "Финальная проверка и рекомендации"],
		priceOptions: [
			{ title: "Зоны риска", price: "после замера", description: "Фары, зоны под ручками, пороги и погрузочная зона.", items: ["Выбор зон вместе с мастером", "Подготовка поверхностей", "Полиуретановая плёнка"] },
			{ title: "Передняя часть", price: "индивидуально", description: "Основные элементы, принимающие на себя пескоструй и сколы.", items: ["Бампер и оптика", "Капот и крылья", "Зеркала и стойки"], featured: true },
			{ title: "Комплексная защита", price: "от 150 000 ₽", description: "Расширенный набор зон или полная оклейка по согласованной карте.", items: ["Подробная карта оклейки", "Максимум скрытых кромок", "Контроль после усадки"] },
		],
		process: defaultServiceProcess,
		comparisonCaption: "Иллюстрация результата. Для публикации реального сравнения загрузите в админке фотографии одного автомобиля до и после оклейки.",
		faqs: defaultServiceFaqs,
		seoTitle: "Оклейка автомобиля защитной плёнкой в Санкт-Петербурге — BleskOFF",
		seoDescription: "Оклейка автомобиля полиуретановой защитной плёнкой в Санкт-Петербурге. Защита кузова от сколов, пескоструя и реагентов.",
	},
	{
		index: "03",
		title: "Керамика и защита ЛКП",
		slug: "keramika",
		lead: "Закрепить результат.",
		description: "Защищаем блеск и упрощаем регулярный уход за кузовом в городских условиях.",
		image: "/images/service-ceramic.jpg",
		beforeImage: "/images/ceramic-before.png",
		afterImage: "/images/ceramic-after.png",
		priceFrom: "от 18 000 ₽",
		priceLead: "Стоимость зависит от состояния кузова, подготовки ЛКП и выбранного защитного состава.",
		duration: "1 день",
		outcomes: ["Более насыщенный цвет и выраженный блеск", "Гидрофобный эффект и простой уход", "Дополнительная защита от городской среды"],
		included: ["Многоэтапная очистка кузова", "Подготовка и обезжиривание ЛКП", "Нанесение выбранного состава", "Сушка и контроль покрытия"],
		priceOptions: [
			{ title: "Базовая защита", price: "от 18 000 ₽", description: "Для ухоженного автомобиля и облегчения регулярной мойки.", items: ["Подготовка ЛКП", "Защитный состав", "Гидрофобный эффект"] },
			{ title: "С коррекцией", price: "после осмотра", description: "Когда перед нанесением требуется вернуть кузову ровный блеск.", items: ["Лёгкая полировка", "Подготовка ЛКП", "Керамическая защита"], featured: true },
			{ title: "Комплекс кузова", price: "индивидуально", description: "Расширенная защита кузова, стёкол и внешних элементов.", items: ["ЛКП и внешние детали", "Антидождь на стёкла", "Рекомендации по уходу"] },
		],
		process: defaultServiceProcess,
		comparisonCaption: "Слева — состояние ЛКП до обработки, справа — результат после подготовки и нанесения защитного покрытия.",
		faqs: defaultServiceFaqs,
		seoTitle: "Керамическое покрытие автомобиля в Санкт-Петербурге — BleskOFF",
		seoDescription: "Керамическое покрытие и защита ЛКП автомобиля в Санкт-Петербурге. Подготовка кузова и нанесение защитных составов от 18 000 ₽.",
	},
	{
		index: "04",
		title: "Химчистка салона",
		slug: "himchistka-salona",
		lead: "Обновить интерьер.",
		description: "Удаляем пятна, запахи и следы эксплуатации, бережно работая с каждым материалом.",
		image: "/images/service-interior.jpg",
		priceFrom: "от 22 000 ₽",
		priceLead: "На стоимость влияют размер салона, степень загрязнения и необходимость сложного демонтажа.",
		duration: "1–2 дня",
		outcomes: ["Чистые ткани, пластик и труднодоступные зоны", "Удаление бытовых запахов и загрязнений", "Свежий аккуратный салон без жирного блеска"],
		included: ["Осмотр материалов и тест составов", "Глубокая очистка сидений, пола и багажника", "Деликатная работа с пластиком и кожей", "Сушка, сборка и финальная проверка"],
		priceOptions: [
			{ title: "Комплексная", price: "от 22 000 ₽", description: "Полная очистка салона и багажного отделения.", items: ["Сиденья и напольные покрытия", "Пластик и труднодоступные зоны", "Финишная сушка"] },
			{ title: "Сложные загрязнения", price: "после осмотра", description: "Для салонов с выраженными пятнами, шерстью или запахами.", items: ["Локальные усиленные обработки", "Несколько циклов очистки", "Контроль после сушки"], featured: true },
			{ title: "С консервацией", price: "индивидуально", description: "Очистка и дополнительная защита материалов интерьера.", items: ["Полная химчистка", "Консервация кожи и пластика", "Защитные составы для тканей"] },
		],
		process: defaultServiceProcess,
		comparisonCaption: "Иллюстрация эффекта очистки. Точный результат зависит от типа материала, возраста и характера загрязнений.",
		faqs: defaultServiceFaqs,
		seoTitle: "Химчистка салона автомобиля в Санкт-Петербурге — BleskOFF",
		seoDescription: "Профессиональная химчистка салона автомобиля в Санкт-Петербурге. Бережная очистка кожи, ткани, пластика и багажника от 22 000 ₽.",
	},
	{
		index: "05",
		title: "Реставрация кожи",
		slug: "restavraciya-kozhi",
		lead: "Вернуть аккуратный вид.",
		description: "Восстанавливаем цвет и фактуру локально, сохраняя заводской характер салона.",
		image: "/images/service-leather.jpg",
		priceFrom: "от 20 000 ₽",
		priceLead: "Цена зависит от площади повреждения, сложности цвета и состояния защитного слоя кожи.",
		duration: "1–2 дня",
		outcomes: ["Ровный цвет без заметных переходов", "Менее заметные потёртости, заломы и царапины", "Аккуратное матовое покрытие без лишнего блеска"],
		included: ["Диагностика кожи и подбор оттенка", "Очистка и подготовка повреждённой зоны", "Локальное восстановление цвета и фактуры", "Защитный финишный слой"],
		priceOptions: [
			{ title: "Локальная зона", price: "от 20 000 ₽", description: "Восстановление отдельного элемента после осмотра мастером.", items: ["Подбор оттенка", "Локальная подготовка", "Финишная защита"] },
			{ title: "Сиденье", price: "после осмотра", description: "Комплексная работа с наиболее нагруженными зонами сиденья.", items: ["Боковая поддержка", "Посадочная часть", "Выравнивание цвета"], featured: true },
			{ title: "Комплекс салона", price: "индивидуально", description: "Несколько элементов с единым подбором цвета и степени матовости.", items: ["Карта повреждений", "Несколько зон реставрации", "Общая консервация кожи"] },
		],
		process: defaultServiceProcess,
		comparisonCaption: "Иллюстрация эффекта. Возможность полной реставрации определяется после оценки глубины повреждений и состояния кожи.",
		faqs: defaultServiceFaqs,
		seoTitle: "Реставрация и покраска кожи автомобиля в Санкт-Петербурге — BleskOFF",
		seoDescription: "Реставрация кожи салона автомобиля в Санкт-Петербурге: восстановление цвета, потёртостей и локальных повреждений от 20 000 ₽.",
	},
	{
		index: "06",
		title: "Детейлинг-мойка",
		slug: "deteyling-moyka",
		lead: "Очистить без компромиссов.",
		description: "Безопасная мойка кузова, дисков, проёмов и сложных зон по детальному регламенту.",
		image: "/images/service-wash.jpg",
		priceFrom: "от 900 ₽",
		priceLead: "Итог зависит от класса автомобиля, степени загрязнения и выбранных дополнительных зон.",
		duration: "от 1 часа",
		outcomes: ["Чистый кузов без грубого механического воздействия", "Проработанные диски, проёмы и сложные зоны", "Подготовленная поверхность для дальнейшего ухода"],
		included: ["Предварительное бесконтактное очищение", "Безопасная ручная мойка кузова", "Очистка дисков и дверных проёмов", "Деликатная сушка и финальный осмотр"],
		priceOptions: [
			{ title: "Регулярная мойка", price: "от 900 ₽", description: "Безопасное поддерживающее очищение автомобиля.", items: ["Предварительная мойка", "Ручная фаза", "Деликатная сушка"] },
			{ title: "Детейлинг-мойка", price: "после осмотра", description: "Углублённая проработка кузова, дисков, проёмов и сложных зон.", items: ["Многоэтапная очистка", "Диски и проёмы", "Финишная консервация"], featured: true },
			{ title: "Подготовка к защите", price: "индивидуально", description: "Глубокая очистка перед полировкой, керамикой или плёнкой.", items: ["Удаление битума и металлов", "Очистка глиной", "Контроль чистоты ЛКП"] },
		],
		process: defaultServiceProcess,
		comparisonCaption: "Иллюстрация эффекта очистки. Фактический результат зависит от характера и давности загрязнений.",
		faqs: defaultServiceFaqs,
		seoTitle: "Детейлинг-мойка автомобиля в Санкт-Петербурге — BleskOFF",
		seoDescription: "Безопасная детейлинг-мойка автомобиля в Санкт-Петербурге: кузов, диски, дверные проёмы и сложные зоны от 900 ₽.",
	},
];

export function displayPriceFrom(value?: string): string {
	const price = value?.trim();
	if (!price) return "По запросу";
	if (/^\d[\d\s\u00a0\u202f]*$/.test(price)) {
		const amount = Number(price.replace(/\D/g, ""));
		return `от ${new Intl.NumberFormat("ru-RU").format(amount)} ₽`;
	}
	return price;
}

export function mergeServices(cmsServices?: CmsService[]): Service[] {
	if (cmsServices === undefined) return defaultServices;

	const defaultsBySlug = new Map(defaultServices.map((service) => [service.slug, service]));
	const defaultsByTitle = new Map(defaultServices.map((service) => [service.title, service]));

	return cmsServices.map((service) => {
		const slug = service.slug || service.title.toLocaleLowerCase("ru-RU").replace(/[^a-z0-9а-яё]+/gi, "-").replace(/^-|-$/g, "");
		const fallback = defaultsBySlug.get(slug) ?? defaultsByTitle.get(service.title) ?? defaultServices[0];
		const populatedCmsFields = Object.fromEntries(
			Object.entries(service).filter(([, value]) => value !== null && value !== undefined),
		) as Partial<Service>;

		return {
			...fallback,
			...populatedCmsFields,
			slug,
			image: service.image || fallback.image,
			priceFrom: displayPriceFrom(service.priceFrom),
			priceLead: service.priceLead || "",
			duration: service.duration || "",
			comparisonCaption: service.comparisonCaption || "",
			outcomes: service.outcomes ?? [],
			included: service.included ?? [],
			priceOptions: service.priceOptions ?? [],
			process: service.process ?? [],
			faqs: service.faqs ?? [],
			seoTitle: service.seoTitle || `${service.title} в Санкт-Петербурге — BleskOFF`,
			seoDescription: service.seoDescription || `${service.description || fallback.description} Стоимость ${displayPriceFrom(service.priceFrom).toLocaleLowerCase("ru-RU")}.`,
		};
	});
}

export const defaultPrograms: Program[] = [
	{ id: "new-car", number: "01", tab: "После покупки", title: "Защита нового автомобиля", items: ["Осмотр кузова и лёгкая корректирующая полировка", "Оклейка зон риска полиуретановой плёнкой", "Керамическое покрытие кузова", "Антидождь на стёкла и детейлинг салона"] },
	{ id: "restore", number: "02", tab: "Вторая молодость", title: "Глубокое восстановление", items: ["Химическая очистка кузова и дисков", "Глубокая полировка от паутины и царапин", "Локальное восстановление сколов и кожи", "Защитное покрытие кузова и салона"] },
	{ id: "sale", number: "03", tab: "Перед продажей", title: "Автомобиль дороже на фото и вживую", items: ["Деликатная мойка и лёгкая полировка", "Химчистка салона и багажника", "Очистка дисков, арок и дверных проёмов", "Финальная консервация и подготовка к съёмке"] },
];

export const defaultPromotions: Promotion[] = [
	{ layout: "first", label: "До 1 августа 2026", value: "−30%", title: "Первый визит", description: "Скидка на услуги автомойки для новых гостей BleskOFF.", permanent: false, validUntil: "2026-08-01", ctaText: "Записаться с выгодой", whatsappMessage: "Здравствуйте! Хочу записаться по акции «Первый визит −30%»" },
	{ layout: "hours", label: "До 1 августа 2026", value: "−20%", title: "Счастливые часы", description: "На услуги автомойки ежедневно с 12:00 до 15:00.", permanent: false, validUntil: "2026-08-01", ctaText: "Записаться", whatsappMessage: "Здравствуйте! Хочу записаться по акции «Счастливые часы −20%»" },
	{ layout: "return", label: "До 1 августа 2026", value: "−15%", title: "Вернитесь за 21 день", description: "Скидка на повторное посещение автомойки в течение 21 дня.", permanent: false, validUntil: "2026-08-01", ctaText: "Записаться", whatsappMessage: "Здравствуйте! Хочу записаться по акции «Повторный визит −15%»" },
	{ layout: "fleet", label: "Постоянная программа", title: "Личный автопарк", description: "Привезите автомобили семьи или компании в один день.", permanent: true, details: [{ label: "2 автомобиля", value: "−15%" }, { label: "3 автомобиля", value: "−20%" }], ctaText: "Уточнить условия", whatsappMessage: "Здравствуйте! Хочу узнать условия программы «Личный автопарк»" },
	{ layout: "cashback", label: "Для постоянных гостей", value: "5%", title: "Кэшбэк", description: "Возвращаем часть стоимости услуг для следующих визитов.", permanent: true, ctaText: "Уточнить условия", whatsappMessage: "Здравствуйте! Хочу узнать условия кэшбэка BleskOFF" },
];

export function currentPromotions(cmsPromotions: Promotion[] | undefined, cmsAvailable: boolean, now = new Date()): Promotion[] {
	const promotions = cmsAvailable ? (cmsPromotions ?? []) : defaultPromotions;
	return promotions.filter(({ permanent, validUntil }) =>
		permanent || !validUntil || new Date(`${validUntil}T23:59:59+03:00`).getTime() >= now.getTime(),
	);
}

export const defaultFaqs: Faq[] = [
	{ question: "Цена изменится в процессе?", answer: "Нет, состав работ и стоимость согласовываем до начала. Если обнаружится скрытая проблема, сначала покажем её и предложим варианты — решение всегда остаётся за вами." },
	{ question: "Можно наблюдать за работой?", answer: "Процессы в студии контролируются камерами. Для длительных работ можно заранее договориться о фото- и видеоотчёте ключевых этапов." },
	{ question: "Парковка во время визита платная?", answer: "Для гостей BleskOFF парковка в бизнес-центре бесплатная. Студия находится на уровне −1." },
	{ question: "Вы работаете с юридическими лицами?", answer: "Да. Работаем по договору, предоставляем закрывающие документы и обсуждаем удобный формат расчётов." },
	{ question: "Как понять, какая услуга нужна?", answer: "Пришлите несколько фотографий при дневном свете или приезжайте на осмотр. Мы объясним состояние поверхностей и предложим решение без лишних процедур." },
];
