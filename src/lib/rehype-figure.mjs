// An image alone in its paragraph becomes a figure with a caption underneath, as on Medium.
// The caption is the image's title, else its alt text:
//   ![Đèo Hải Vân](/img/hai-van.jpg "Đèo Hải Vân lúc 6 giờ sáng")  -> caption "Đèo Hải Vân lúc 6 giờ sáng"
//   ![Đèo Hải Vân lúc 6 giờ sáng](/img/hai-van.jpg)              -> caption "Đèo Hải Vân lúc 6 giờ sáng"
//   ![](/img/hai-van.jpg)                                         -> no caption
export default function rehypeFigure() {
	return (tree) => {
		visit(tree);
	};
}

const isBlank = (node) => node.type === 'text' && !node.value.trim();

function visit(node) {
	if (!node.children) return;
	node.children = node.children.map((child) => {
		const image = loneImage(child);
		if (!image) {
			visit(child);
			return child;
		}
		const { title, alt } = image.properties;
		const caption = title || alt;
		delete image.properties.title;
		return {
			type: 'element',
			tagName: 'figure',
			properties: {},
			children: caption
				? [image, { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: String(caption) }] }]
				: [image],
		};
	});
}

function loneImage(node) {
	if (node.type !== 'element' || node.tagName !== 'p') return undefined;
	const content = node.children.filter((child) => !isBlank(child));
	const [only] = content;
	return content.length === 1 && only.type === 'element' && only.tagName === 'img' ? only : undefined;
}
