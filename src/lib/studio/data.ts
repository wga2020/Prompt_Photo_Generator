import type {
  PhotoType, AgeRange, Profession, Environment, Expression, Mood, Quality,
  StudioStyle, Camera, Lens, CameraEffect, LightingSetup, Pose, ExportPlatform,
} from './types';

export const photoTypes: PhotoType[] = [
  { id: 'retrato_profesional', label: 'Retrato Profesional', description: 'Retrato corporativo limpio para LinkedIn, CV o perfil profesional.' },
  { id: 'corporativo', label: 'Corporativo', description: 'Sesión ejecutiva en oficina o entorno corporativo de alta gama.' },
  { id: 'editorial', label: 'Editorial', description: 'Estilo de revista, alta moda y dirección artística marcada.' },
  { id: 'moda', label: 'Moda', description: 'Editorial de moda con estilismo, ambiente y luz editorial.' },
  { id: 'lifestyle', label: 'Lifestyle', description: 'Retrato natural y cotidiano, luz suave y ambiente relajado.' },
  { id: 'cinematico', label: 'Cinemático', description: 'Iluminación dramática de cine, atmósfera envolvente.' },
  { id: 'producto', label: 'Producto', description: 'Fotografía de producto con lighting controlado.' },
  { id: 'marca_personal', label: 'Marca Personal', description: 'Sesión dirigida a marca personal, coherente y reconocible.' },
];

export const ageRanges: AgeRange[] = [
  { id: '18-25', label: '18 – 25', value: 22 },
  { id: '25-35', label: '25 – 35', value: 30 },
  { id: '35-45', label: '35 – 45', value: 40 },
  { id: '45-50', label: '45 – 50', value: 48 },
  { id: '50-60', label: '50 – 60', value: 55 },
  { id: '60-70', label: '60 – 70', value: 65 },
  { id: '70+', label: '70+', value: 72 },
];

export const professions: Profession[] = [
  { id: 'ceo', label: 'CEO / Director General', labelEn: 'CEO' },
  { id: 'doctor', label: 'Doctor / Médico', labelEn: 'Doctor' },
  { id: 'empresario', label: 'Empresario', labelEn: 'Businessman' },
  { id: 'artista', label: 'Artista', labelEn: 'Artist' },
  { id: 'coach', label: 'Coach / Mentor', labelEn: 'Coach' },
  { id: 'autor', label: 'Autor / Escritor', labelEn: 'Author' },
  { id: 'profesional', label: 'Profesional', labelEn: 'Professional' },
  { id: 'tecnico', label: 'Técnico / Ingeniero', labelEn: 'Engineer' },
  { id: 'abogado', label: 'Abogado', labelEn: 'Lawyer' },
  { id: 'creativo', label: 'Director Creativo', labelEn: 'Creative Director' },
  { id: 'profesor', label: 'Profesor / Académico', labelEn: 'Professor' },
  { id: 'financiero', label: 'Experto Financiero', labelEn: 'Financial Advisor' },
  { id: 'tech_founder', label: 'Fundador Tech', labelEn: 'Tech Founder' },
  { id: 'speaker', label: 'Conferencista', labelEn: 'Speaker' },
];

export const environments: Environment[] = [
  { id: 'modern-office', label: 'Oficina moderna', promptEn: 'modern glass office with city skyline background', icon: '🏢' },
  { id: 'executive-office', label: 'Oficina ejecutiva', promptEn: 'high-end executive office with bookshelf', icon: '🏛️' },
  { id: 'creative-studio', label: 'Estudio creativo', promptEn: 'creative studio with industrial background', icon: '🎨' },
  { id: 'library', label: 'Biblioteca', promptEn: 'elegant library with warm wood tones', icon: '📚' },
  { id: 'clinic', label: 'Clínica moderna', promptEn: 'modern medical clinic with clean surfaces', icon: '⚕️' },
  { id: 'outdoor-city', label: 'Ciudad exterior', promptEn: 'modern city street with blurred background', icon: '🌆' },
  { id: 'neutral-studio', label: 'Estudio neutro', promptEn: 'neutral studio backdrop, soft grey gradient', icon: '🎭' },
  { id: 'luxury-loft', label: 'Loft de lujo', promptEn: 'luxury loft with floor-to-ceiling windows', icon: '🏙️' },
  { id: 'conference-stage', label: 'Escenario conferencia', promptEn: 'conference stage with soft spotlight', icon: '🎤' },
  { id: 'tech-office', label: 'Oficina tech', promptEn: 'modern tech office with ambient blue lighting', icon: '💻' },
];

export const expressions: Expression[] = [
  { id: 'calm-confident', label: 'Calmado y seguro', promptEn: 'calm confident expression' },
  { id: 'warm-smile', label: 'Sonrisa cálida', promptEn: 'warm genuine smile' },
  { id: 'serious', label: 'Serio y enfocado', promptEn: 'serious focused expression' },
  { id: 'friendly', label: 'Amigable y cercano', promptEn: 'friendly approachable expression' },
  { id: 'powerful', label: 'Poderoso e intenso', promptEn: 'powerful intense expression' },
  { id: 'serene', label: 'Sereno y elegante', promptEn: 'serene elegant expression' },
  { id: 'mysterious', label: 'Misterioso', promptEn: 'mysterious enigmatic expression' },
  { id: 'joyful', label: 'Alegre y dinámico', promptEn: 'joyful dynamic expression' },
];

export const moods: Mood[] = [
  { id: 'professional', label: 'Profesional', promptEn: 'professional and polished mood' },
  { id: 'warm', label: 'Cálido', promptEn: 'warm and inviting mood' },
  { id: 'dramatic', label: 'Dramático', promptEn: 'dramatic and cinematic mood' },
  { id: 'minimal', label: 'Minimalista', promptEn: 'minimal and clean mood' },
  { id: 'luxury', label: 'Lujoso', promptEn: 'luxury and sophisticated mood' },
  { id: 'friendly', label: 'Cercano', promptEn: 'friendly and approachable mood' },
  { id: 'powerful', label: 'Poderoso', promptEn: 'powerful and authoritative mood' },
  { id: 'artistic', label: 'Artístico', promptEn: 'artistic and editorial mood' },
];

export const qualities: Quality[] = [
  { id: 'standard', label: 'Estándar', modifiersEn: 'high resolution, professional photography' },
  { id: 'high', label: 'Alta (4K)', modifiersEn: '4K ultra high resolution, professional photography, sharp details' },
  { id: 'ultra', label: 'Ultra (8K)', modifiersEn: '8K ultra realistic, hyper-detailed, professional photography, award-winning' },
  { id: 'editorial', label: 'Editorial', modifiersEn: 'editorial quality, magazine-grade, professional color grading' },
];

export const cameras: Camera[] = [
  { id: 'canon-r5', name: 'Canon EOS R5', sensor: 'Full-frame CMOS 45 MP', resolution: '45 MP', features: '8K video, IBIS 5 stops, Dual Pixel AF II', useCases: 'Retrato, bodas, estudio, comercial' },
  { id: 'canon-5d4', name: 'Canon 5D Mark IV', sensor: 'Full-frame CMOS 30.4 MP', resolution: '30.4 MP', features: '61-pt AF, 4K video, Dual Pixel AF', useCases: 'Retrato clásico, editorial, corporativo' },
  { id: 'sony-a7rv', name: 'Sony A7R V', sensor: 'Full-frame CMOS 61 MP', resolution: '61 MP', features: 'AI autofocus, 8K video, 4-axis screen', useCases: 'Alta resolución, moda, producto, fine art' },
  { id: 'nikon-z8', name: 'Nikon Z8', sensor: 'Full-frame Stacked CMOS 45.7 MP', resolution: '45.7 MP', features: '8K60 video, no mechanical shutter, 120 fps', useCases: 'Acción, retrato, video híbrido' },
  { id: 'leica-q3', name: 'Leica Q3', sensor: 'Full-frame BSI CMOS 60 MP', resolution: '60 MP', features: 'Summilux 28mm f/1.7 fijo, 8K video', useCases: 'Street photography, lifestyle, documentary' },
];

export const lenses: Lens[] = [
  { id: '35mm', focal: '35mm', name: 'Gran angular clásico', description: 'Incluye el entorno, ideal para storytelling y lifestyle.', idealFor: 'Lifestyle, ambiental, documento' },
  { id: '50mm', focal: '50mm', name: 'Normal / Natural', description: 'Perspectiva similar al ojo humano, versátil para todo.', idealFor: 'Retrato ambiental, editorial' },
  { id: '85mm', focal: '85mm', name: 'Retrato clásico', description: 'Compresión facial ideal, bokeh cremoso y separación del fondo.', idealFor: 'Retrato profesional, headshot' },
  { id: '135mm', focal: '135mm', name: 'Tele retrato', description: 'Compresión extrema, fondo muy desenfocado, íntimo.', idealFor: 'Retrato editorial, detalle, moda' },
];

export const cameraEffects: CameraEffect[] = [
  { id: 'bokeh', name: 'Bokeh', description: 'Fondo cremoso desenfocado que separa al sujeto.', promptEn: 'creamy bokeh background, shallow depth of field, f/1.4' },
  { id: 'depth-of-field', name: 'Depth of Field', description: 'Profundidad de campo controlada, enfoque selectivo.', promptEn: 'controlled depth of field, selective focus, f/2.8' },
  { id: 'cinematic-blur', name: 'Cinematic Blur', description: 'Desenfoque cinematográfico con estilo anamórfico.', promptEn: 'cinematic blur, anamorphic bokeh, shallow depth, oval bokeh' },
  { id: 'studio-sharpness', name: 'Studio Sharpness', description: 'Máxima nitidez de estudio, todo enfocado y nítido.', promptEn: 'studio sharpness, ultra sharp, f/8, every detail in focus' },
];

export const lightingSetups: LightingSetup[] = [
  { id: 'golden-hour', name: 'Golden Hour', category: 'natural', description: 'Luz cálida del atardecer, tonos dorados y sombras suaves.', promptEn: 'golden hour lighting, warm sunset tones, soft shadows', icon: '🌅' },
  { id: 'window-light', name: 'Window Light', category: 'natural', description: 'Luz natural lateral de ventana, suave y direccional.', promptEn: 'soft natural window light from the left, directional but soft', icon: '🪟' },
  { id: 'soft-daylight', name: 'Soft Daylight', category: 'natural', description: 'Día nublado suave, sin sombras duras, equilibrado.', promptEn: 'soft diffused daylight, overcast softbox effect, even lighting', icon: '☁️' },
  { id: 'softbox', name: 'Softbox', category: 'studio', description: 'Luz difuminada de estudio, neutral y profesional.', promptEn: 'softbox studio lighting, soft diffused key light, even illumination', icon: '💡' },
  { id: 'rembrandt', name: 'Rembrandt', category: 'studio', description: 'Triángulo de luz en la mejilla, dramático clásico.', promptEn: 'Rembrandt lighting, triangle of light on the cheek, dramatic studio', icon: '🔺' },
  { id: 'butterfly', name: 'Butterfly', category: 'studio', description: 'Luz frontal alta, sombra de mariposa bajo la nariz.', promptEn: 'butterfly lighting, paramount lighting, soft shadow under nose', icon: '🦋' },
  { id: 'split-lighting', name: 'Split Lighting', category: 'studio', description: 'Mitad iluminada, mitad en sombra, muy dramático.', promptEn: 'split lighting, half face in shadow, dramatic contrast', icon: '⚖️' },
  { id: 'moody', name: 'Moody', category: 'cinematic', description: 'Atmósfera melancólica, sombras profundas y luz baja.', promptEn: 'moody low-key lighting, deep shadows, cinematic atmosphere', icon: '🌙' },
  { id: 'neon', name: 'Neon', category: 'cinematic', description: 'Luz neón magenta y cian, estética cyberpunk.', promptEn: 'neon lighting, magenta and cyan glow, cyberpunk cinematic', icon: '🌃' },
  { id: 'low-key', name: 'Low Key', category: 'cinematic', description: 'Fondo oscuro, sujeto iluminado por un foco, alto contraste.', promptEn: 'low key lighting, dark background, single spotlight, high contrast', icon: '🔦' },
];

export const poses: Pose[] = [
  { id: 'executive-stance', name: 'Executive Stance', gender: 'male', description: 'De pie, postura recta, mirando a cámara con confianza.', promptEn: 'standing executive stance, shoulders back, looking directly at the camera with confidence' },
  { id: 'arms-crossed', name: 'Arms Crossed', gender: 'male', description: 'Brazos cruzados, expresión segura y autoritaria.', promptEn: 'arms crossed over chest, confident authoritative expression' },
  { id: 'sitting-desk', name: 'Sitting at Desk', gender: 'male', description: 'Sentado en escritorio, manos apoyadas, postura relajada.', promptEn: 'sitting at desk, hands resting on desk, relaxed confident posture' },
  { id: 'looking-camera', name: 'Looking Camera', gender: 'male', description: 'Mirada directa a cámara, ligera sonrisa, pose natural.', promptEn: 'looking directly into the camera, slight confident smile, natural pose' },
  { id: 'confident-pose', name: 'Confident Pose', gender: 'female', description: 'Postura segura, mano en cadera, mirada al frente.', promptEn: 'confident pose, hand on hip, looking forward with assurance' },
  { id: 'elegant-posture', name: 'Elegant Posture', gender: 'female', description: 'Postura elegante, cuello alargado, hombros relajados.', promptEn: 'elegant posture, elongated neck, relaxed shoulders, graceful stance' },
  { id: 'professional-smile', name: 'Professional Smile', gender: 'female', description: 'Sonrisa profesional cálida, mirada directa y serena.', promptEn: 'professional warm smile, direct eye contact, serene expression' },
  { id: 'sitting-elegant', name: 'Sitting Elegant', gender: 'female', description: 'Sentada elegantemente, piernas cruzadas, manos en regazo.', promptEn: 'sitting elegantly, legs crossed, hands folded in lap' },
  { id: 'candid-walking', name: 'Candid Walking', gender: 'universal', description: 'Caminando naturalmente, mirada al frente, dinámico.', promptEn: 'candid walking pose, natural movement, dynamic framing' },
  { id: 'leaning-wall', name: 'Leaning on Wall', gender: 'universal', description: 'Apoyado en pared, postura casual y relajada.', promptEn: 'leaning against a wall, casual relaxed pose, confident stance' },
];

export const exportPlatforms: ExportPlatform[] = [
  { id: 'midjourney', name: 'Midjourney', format: 'Texto con parámetros --ar --style', hint: 'Añade --ar 4:5 --style raw --v 6 al final', icon: '🚢' },
  { id: 'dalle', name: 'DALL·E 3', format: 'Texto natural en inglés', hint: 'Prompt descriptivo en una sola línea', icon: '🎨' },
  { id: 'flux', name: 'Flux', format: 'Texto natural en inglés', hint: 'Describe con detalle y separa por comas', icon: '⚡' },
  { id: 'stable-diffusion', name: 'Stable Diffusion', format: 'Tags + negative prompt', hint: 'Usa prompt + negative prompt en bloques separados', icon: '🧩' },
  { id: 'leonardo', name: 'Leonardo AI', format: 'Texto natural + ajustes', hint: 'Describe con detalle y selecciona el modelo adecuado', icon: '🦁' },
  { id: 'generic', name: 'Universal', format: 'Texto limpio universal', hint: 'Compatible con cualquier generador', icon: '🌐' },
];

export const styles: StudioStyle[] = [
  { id: 'exec-corporate', name: 'Executive Corporate', category: 'Corporativo', gender: 'male', description: 'Traje a medida azul marino, oficina moderna con vistas a la ciudad y luz natural lateral.', promptTemplate: 'Professional executive corporate portrait of a {age}-year-old man, wearing a tailored navy blue suit with a crisp white shirt and silk tie, looking directly at the camera with a calm confident expression, in a modern glass office with city skyline background, natural window lighting from the left, shot on Canon EOS R5 with 85mm lens, corporate photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'natural window light' },
  { id: 'ceo-luxury', name: 'CEO Luxury', category: 'Lujo', gender: 'male', description: 'Traje negro premium con reloj de lujo, oficina de alta gama, iluminación dramática cinemática.', promptTemplate: 'Professional luxury CEO portrait of a {age}-year-old man, wearing a premium black suit with a luxury watch, looking at the camera with a powerful intense expression, in a high-end executive office, dramatic cinematic lighting, shot on Sony A7R V with 85mm lens, luxury photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'dramatic cinematic' },
  { id: 'entrepreneur-startup', name: 'Entrepreneur Startup', category: 'Startup', gender: 'male', description: 'Smart casual, workspace creativo, sonrisa amable y luz natural diurna.', promptTemplate: 'Professional startup entrepreneur portrait of a {age}-year-old man, wearing smart casual attire with a fitted blazer over a t-shirt, warm genuine smile, in a creative studio with industrial background, soft diffused daylight, shot on Leica Q3 with 35mm lens, lifestyle photography style', camera: 'Leica Q3', lens: '35mm', lighting: 'soft daylight' },
  { id: 'linkedin-pro-m', name: 'LinkedIn Professional', category: 'Corporativo', gender: 'male', description: 'Headshot limpio para LinkedIn, fondo neutro y luz de estudio suave.', promptTemplate: 'Professional LinkedIn headshot of a {age}-year-old man, wearing a navy blue blazer over a white shirt, warm genuine smile, neutral studio backdrop with soft grey gradient, softbox studio lighting, shot on Canon EOS R5 with 85mm lens, corporate headshot photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'softbox' },
  { id: 'doctor-m', name: 'Doctor / Medical', category: 'Médico', gender: 'male', description: 'Bata blanca, clínica moderna, expresión cercana y luz natural suave.', promptTemplate: 'Professional medical portrait of a {age}-year-old man, wearing a white doctor coat over a light blue shirt, friendly approachable expression, in a modern medical clinic with clean surfaces, soft natural window light, shot on Canon 5D Mark IV with 50mm lens, medical photography style', camera: 'Canon 5D Mark IV', lens: '50mm', lighting: 'window light' },
  { id: 'lawyer-m', name: 'Lawyer', category: 'Legal', gender: 'male', description: 'Traje oscuro con corbata, expresión seria y luz lateral dramática.', promptTemplate: 'Professional legal portrait of a {age}-year-old man, wearing a dark charcoal suit with a silk tie, serious focused expression, in a high-end executive office with bookshelf, Rembrandt lighting, shot on Sony A7R V with 85mm lens, legal photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'Rembrandt' },
  { id: 'creative-director', name: 'Creative Director', category: 'Creativo', gender: 'male', description: 'Ropa moderna, fondo de estudio creativo e iluminación editorial.', promptTemplate: 'Professional creative director portrait of a {age}-year-old man, wearing modern designer clothing with artistic accessories, confident artistic expression, in a creative studio with industrial background, editorial studio lighting, shot on Nikon Z8 with 50mm lens, creative photography style', camera: 'Nikon Z8', lens: '50mm', lighting: 'editorial studio' },
  { id: 'professor-m', name: 'Academic Professor', category: 'Académico', gender: 'male', description: 'Blazer elegante en biblioteca, expresión sabia y luz natural cálida.', promptTemplate: 'Professional academic portrait of a {age}-year-old man, wearing an elegant tweed blazer, serene elegant expression, in an elegant library with warm wood tones, warm natural window light, shot on Canon 5D Mark IV with 50mm lens, academic photography style', camera: 'Canon 5D Mark IV', lens: '50mm', lighting: 'warm window light' },
  { id: 'financial-m', name: 'Financial Expert', category: 'Financiero', gender: 'male', description: 'Traje azul marino, rascacielos al fondo y sonrisa segura.', promptTemplate: 'Professional financial portrait of a {age}-year-old man, wearing a navy blue suit with a white shirt, calm confident expression, in a modern glass office with city skyline background, natural window lighting, shot on Canon EOS R5 with 85mm lens, financial photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'window light' },
  { id: 'tech-founder-m', name: 'Tech Founder', category: 'Tech', gender: 'male', description: 'Outfit minimalista negro, oficina tech con luz ambiental azul.', promptTemplate: 'Professional tech portrait of a {age}-year-old man, wearing a minimalist black outfit, calm confident expression, in a modern tech office with ambient blue lighting, shot on Sony A7R V with 50mm lens, tech photography style', camera: 'Sony A7R V', lens: '50mm', lighting: 'ambient blue' },
  { id: 'bw-m', name: 'Black & White Portrait', category: 'Artístico', gender: 'male', description: 'Blanco y negro, sombras dramáticas, luz clásica de estudio.', promptTemplate: 'Professional black and white portrait of a {age}-year-old man, wearing a dark turtleneck, serious focused expression, neutral studio backdrop, Rembrandt lighting with deep contrast, shot on Leica Q3 with 50mm lens, fine art black and white photography style', camera: 'Leica Q3', lens: '50mm', lighting: 'Rembrandt B&W' },
  { id: 'magazine-m', name: 'Magazine Cover', category: 'Editorial', gender: 'male', description: 'Portada de revista, alta moda y dirección artística editorial.', promptTemplate: 'Professional magazine cover portrait of a {age}-year-old man, wearing high-fashion designer clothing, powerful intense expression, in a luxury loft with floor-to-ceiling windows, cinematic moody lighting, shot on Sony A7R V with 85mm lens, editorial fashion photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'cinematic moody' },
  { id: 'outdoor-m', name: 'Outdoor Business', category: 'Outdoor', gender: 'male', description: 'Retrato de negocios en exterior, ciudad al fondo y golden hour.', promptTemplate: 'Professional outdoor business portrait of a {age}-year-old man, wearing a tailored blazer with open collar shirt, warm genuine smile, modern city street with blurred background, golden hour lighting, shot on Nikon Z8 with 85mm lens, outdoor lifestyle photography style', camera: 'Nikon Z8', lens: '85mm', lighting: 'golden hour' },
  { id: 'cinematic-m', name: 'Cinematic Hero', category: 'Cinemático', gender: 'male', description: 'Retrato cinematográfico, expresión poderosa y atmósfera dramática.', promptTemplate: 'Professional cinematic hero portrait of a {age}-year-old man, wearing a dark fitted outfit, powerful intense expression, dark atmospheric background, moody low-key lighting with deep shadows, shot on Sony A7R V with 135mm lens, cinematic photography style', camera: 'Sony A7R V', lens: '135mm', lighting: 'low-key cinematic' },
  { id: 'minimal-m', name: 'Minimal Studio', category: 'Studio', gender: 'male', description: 'Estudio minimalista, fondo neutro y luz softbox limpia.', promptTemplate: 'Professional minimal studio portrait of a {age}-year-old man, wearing a simple white t-shirt, calm confident expression, neutral studio backdrop with soft grey gradient, softbox studio lighting, shot on Canon EOS R5 with 85mm lens, minimal photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'softbox' },
  { id: 'author-m', name: 'Author / Writer', category: 'Editorial', gender: 'male', description: 'Autor entre libros, atmósfera intelectual y luz cálida cinematográfica.', promptTemplate: 'Professional author portrait of a {age}-year-old man, wearing a casual elegant sweater, serene elegant expression, in an elegant library with warm wood tones, warm cinematic lighting, shot on Leica Q3 with 35mm lens, editorial photography style', camera: 'Leica Q3', lens: '35mm', lighting: 'warm cinematic' },
  { id: 'speaker-m', name: 'Speaker / Coach', category: 'Personal Branding', gender: 'male', description: 'Conferencista seguro, fondo de conferencia y luz dinámica.', promptTemplate: 'Professional speaker portrait of a {age}-year-old man, wearing a fitted blazer with open collar, warm genuine smile, on a conference stage with soft spotlight, dynamic stage lighting, shot on Nikon Z8 with 85mm lens, personal branding photography style', camera: 'Nikon Z8', lens: '85mm', lighting: 'stage spotlight' },
  { id: 'luxury-entrepreneur-m', name: 'Luxury Entrepreneur', category: 'Lujo', gender: 'male', description: 'Traje de diseñador, oficina de lujo y fotografía premium de lifestyle.', promptTemplate: 'Professional luxury entrepreneur portrait of a {age}-year-old man, wearing a designer suit, confident expression, in a luxury loft with floor-to-ceiling windows, golden hour lighting mixed with studio light, shot on Sony A7R V with 85mm lens, luxury lifestyle photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'golden hour + studio' },
  { id: 'mature-m', name: 'Mature Wisdom', category: 'Artístico', gender: 'male', description: 'Hombre maduro de 70 años, cabello plateado y luz suave de ventana.', promptTemplate: 'Professional mature wisdom portrait of a 72-year-old man, silver hair, wearing an elegant cardigan, serene elegant expression, in an elegant library with warm wood tones, soft natural window light, shot on Leica Q3 with 50mm lens, fine art photography style', camera: 'Leica Q3', lens: '50mm', lighting: 'soft window light' },
  { id: 'futuristic-m', name: 'Futuristic AI', category: 'Tech', gender: 'male', description: 'Experto en tecnología, entorno digital moderno y luz neón cinemática.', promptTemplate: 'Professional futuristic tech portrait of a {age}-year-old man, wearing a sleek minimalist black outfit, confident expression, in a modern tech office with ambient blue lighting, neon lighting with magenta and cyan glow, shot on Nikon Z8 with 50mm lens, futuristic photography style', camera: 'Nikon Z8', lens: '50mm', lighting: 'neon cinematic' },
  { id: 'exec-woman', name: 'Executive Woman', category: 'Corporativo', gender: 'female', description: 'Blazer azul marino, sonrisa cálida, oficina moderna con vistas.', promptTemplate: 'Professional executive portrait of a {age}-year-old woman, wearing a navy blue blazer over a white blouse, warm genuine smile, in a modern glass office with city skyline background, natural window lighting from the left, shot on Canon EOS R5 with 85mm lens, corporate photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'window light' },
  { id: 'ceo-luxury-w', name: 'CEO Luxury Woman', category: 'Lujo', gender: 'female', description: 'Outfit elegante de negocio, oficina premium e iluminación cinemática.', promptTemplate: 'Professional luxury CEO portrait of a {age}-year-old woman, wearing an elegant business outfit with designer accessories, powerful intense expression, in a high-end executive office, dramatic cinematic lighting, shot on Sony A7R V with 85mm lens, luxury photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'cinematic' },
  { id: 'entrepreneur-w', name: 'Entrepreneur', category: 'Startup', gender: 'female', description: 'Smart casual, workspace creativo y luz natural diurna.', promptTemplate: 'Professional startup entrepreneur portrait of a {age}-year-old woman, wearing smart casual attire, warm genuine smile, in a creative studio with industrial background, soft diffused daylight, shot on Leica Q3 with 35mm lens, lifestyle photography style', camera: 'Leica Q3', lens: '35mm', lighting: 'soft daylight' },
  { id: 'linkedin-pro-w', name: 'LinkedIn Professional', category: 'Corporativo', gender: 'female', description: 'Headshot limpio, fondo claro y luz de estudio.', promptTemplate: 'Professional LinkedIn headshot of a {age}-year-old woman, wearing a professional blazer, warm genuine smile, neutral studio backdrop with soft grey gradient, softbox studio lighting, shot on Canon EOS R5 with 85mm lens, corporate headshot photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'softbox' },
  { id: 'doctor-w', name: 'Doctor Woman', category: 'Médico', gender: 'female', description: 'Bata blanca, clínica moderna y expresión amable.', promptTemplate: 'Professional medical portrait of a {age}-year-old woman, wearing a white doctor coat, friendly approachable expression, in a modern medical clinic with clean surfaces, soft natural window light, shot on Canon 5D Mark IV with 50mm lens, medical photography style', camera: 'Canon 5D Mark IV', lens: '50mm', lighting: 'window light' },
  { id: 'lawyer-w', name: 'Lawyer Woman', category: 'Legal', gender: 'female', description: 'Traje elegante, oficina legal y expresión confiada.', promptTemplate: 'Professional legal portrait of a {age}-year-old woman, wearing an elegant dark suit, confident expression, in a high-end executive office with bookshelf, Rembrandt lighting, shot on Sony A7R V with 85mm lens, legal photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'Rembrandt' },
  { id: 'creative-w', name: 'Creative Woman', category: 'Creativo', gender: 'female', description: 'Estudio artístico, outfit de moda y estilo editorial.', promptTemplate: 'Professional creative portrait of a {age}-year-old woman, wearing modern designer clothing, confident artistic expression, in a creative studio with industrial background, editorial studio lighting, shot on Nikon Z8 with 50mm lens, creative photography style', camera: 'Nikon Z8', lens: '50mm', lighting: 'editorial studio' },
  { id: 'professor-w', name: 'Professor Woman', category: 'Académico', gender: 'female', description: 'Biblioteca, expresión inteligente y luz cálida.', promptTemplate: 'Professional academic portrait of a {age}-year-old woman, wearing an elegant cardigan, serene elegant expression, in an elegant library with warm wood tones, warm natural window light, shot on Canon 5D Mark IV with 50mm lens, academic photography style', camera: 'Canon 5D Mark IV', lens: '50mm', lighting: 'warm window light' },
  { id: 'financial-w', name: 'Financial Advisor', category: 'Financiero', gender: 'female', description: 'Outfit profesional, oficina moderna y retrato premium.', promptTemplate: 'Professional financial portrait of a {age}-year-old woman, wearing a professional navy suit, calm confident expression, in a modern glass office with city skyline background, natural window lighting, shot on Canon EOS R5 with 85mm lens, financial photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'window light' },
  { id: 'tech-w', name: 'Tech Leader', category: 'Tech', gender: 'female', description: 'Ejecutiva tech, oficina moderna y luz ambiental azul.', promptTemplate: 'Professional tech portrait of a {age}-year-old woman, wearing a sleek minimalist outfit, confident expression, in a modern tech office with ambient blue lighting, shot on Sony A7R V with 50mm lens, tech photography style', camera: 'Sony A7R V', lens: '50mm', lighting: 'ambient blue' },
  { id: 'bw-w', name: 'Black & White', category: 'Artístico', gender: 'female', description: 'Blanco y negro, dramático, luz clásica de estudio.', promptTemplate: 'Professional black and white portrait of a {age}-year-old woman, wearing a dark turtleneck, serious focused expression, neutral studio backdrop, Rembrandt lighting with deep contrast, shot on Leica Q3 with 50mm lens, fine art black and white photography style', camera: 'Leica Q3', lens: '50mm', lighting: 'Rembrandt B&W' },
  { id: 'magazine-w', name: 'Magazine Style', category: 'Editorial', gender: 'female', description: 'Editorial de moda, estilo de revista y alta gama.', promptTemplate: 'Professional magazine portrait of a {age}-year-old woman, wearing high-fashion designer clothing, powerful intense expression, in a luxury loft with floor-to-ceiling windows, cinematic moody lighting, shot on Sony A7R V with 85mm lens, editorial fashion photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'cinematic moody' },
  { id: 'outdoor-w', name: 'Outdoor Professional', category: 'Outdoor', gender: 'female', description: 'Retrato profesional en exterior, ciudad y golden hour.', promptTemplate: 'Professional outdoor portrait of a {age}-year-old woman, wearing an elegant blazer, warm genuine smile, modern city street with blurred background, golden hour lighting, shot on Nikon Z8 with 85mm lens, outdoor lifestyle photography style', camera: 'Nikon Z8', lens: '85mm', lighting: 'golden hour' },
  { id: 'cinematic-w', name: 'Cinematic Woman', category: 'Cinemático', gender: 'female', description: 'Retrato cinematográfico, expresión poderosa y atmósfera dramática.', promptTemplate: 'Professional cinematic portrait of a {age}-year-old woman, wearing a dark elegant outfit, powerful intense expression, dark atmospheric background, moody low-key lighting with deep shadows, shot on Sony A7R V with 135mm lens, cinematic photography style', camera: 'Sony A7R V', lens: '135mm', lighting: 'low-key cinematic' },
  { id: 'minimal-w', name: 'Minimal Studio', category: 'Studio', gender: 'female', description: 'Estudio minimalista, fondo neutro y luz suave.', promptTemplate: 'Professional minimal studio portrait of a {age}-year-old woman, wearing a simple white top, calm confident expression, neutral studio backdrop with soft grey gradient, softbox studio lighting, shot on Canon EOS R5 with 85mm lens, minimal photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'softbox' },
  { id: 'author-w', name: 'Author Woman', category: 'Editorial', gender: 'female', description: 'Escritora entre libros, ambiente creativo y luz cálida.', promptTemplate: 'Professional author portrait of a {age}-year-old woman, wearing a casual elegant sweater, serene elegant expression, in an elegant library with warm wood tones, warm cinematic lighting, shot on Leica Q3 with 35mm lens, editorial photography style', camera: 'Leica Q3', lens: '35mm', lighting: 'warm cinematic' },
  { id: 'coach-w', name: 'Coach / Mentor', category: 'Personal Branding', gender: 'female', description: 'Coach segura, sonrisa confiada y ambiente profesional.', promptTemplate: 'Professional coach portrait of a {age}-year-old woman, wearing professional attire, warm genuine smile, in a modern glass office, natural window lighting, shot on Canon EOS R5 with 85mm lens, personal branding photography style', camera: 'Canon EOS R5', lens: '85mm', lighting: 'window light' },
  { id: 'luxury-w', name: 'Luxury Brand Woman', category: 'Lujo', gender: 'female', description: 'Ropa de diseñador, oficina premium y alta moda.', promptTemplate: 'Professional luxury portrait of a {age}-year-old woman, wearing designer clothing with elegant accessories, confident expression, in a luxury loft with floor-to-ceiling windows, golden hour lighting, shot on Sony A7R V with 85mm lens, luxury fashion photography style', camera: 'Sony A7R V', lens: '85mm', lighting: 'golden hour' },
  { id: 'mature-w', name: 'Mature Elegant Woman', category: 'Artístico', gender: 'female', description: 'Mujer elegante de 65 años, sabiduría y confianza, luz natural suave.', promptTemplate: 'Professional mature portrait of a 65-year-old woman, elegant silver hair, wearing an elegant outfit, serene elegant expression, soft natural window light, shot on Leica Q3 with 50mm lens, fine art photography style', camera: 'Leica Q3', lens: '50mm', lighting: 'soft window light' },
  { id: 'futuristic-w', name: 'Futuristic AI Woman', category: 'Tech', gender: 'female', description: 'Líder tech femenina, entorno digital y luz neón cinemática.', promptTemplate: 'Professional futuristic tech portrait of a {age}-year-old woman, wearing a sleek minimalist outfit, confident expression, in a modern tech office with ambient blue lighting, neon lighting with magenta and cyan glow, shot on Nikon Z8 with 50mm lens, futuristic photography style', camera: 'Nikon Z8', lens: '50mm', lighting: 'neon cinematic' },
];

export const defaultConfig = {
  photoType: 'retrato_profesional',
  gender: 'male' as const,
  ageRange: '35-45',
  profession: 'profesional',
  outfit: '',
  environment: 'modern-office',
  expression: 'calm-confident',
  mood: 'professional',
  quality: 'high',
  notes: '',
  styleId: 'exec-corporate',
  camera: 'canon-r5',
  lens: '85mm',
  effect: 'bokeh',
  lighting: 'softbox',
  pose: 'executive-stance',
  preserveIdentity: false,
  referenceSummary: null as string | null,
};
