/** Here we can define any JavaScript-based resources and extensions to tables

export class MyCustomResource extends tables.TableName {
	// we can define our own custom POST handler
	post(content) {
		// do something with the incoming content;
		return super.post(content);
	}
	// or custom GET handler
	get() {
		// we can modify this resource before returning
		return super.get();
	}
}
 */

const { Post, Plant, Enthusiast } = tables;

// we can also define a custom resource without a specific table
export class Greeting extends Resource {
	// a "Hello, world!" handler
	get() {
		return { greeting: 'Hello, world!' };
	}
}

export class Feed extends Resource {
	get() {
		// TODO: pull this from database... something like... 
		// const plants = await sql(`SELECT id, title, author, date, image_ref FROM posts WHERE ...`);
		// const result = { content: plants.map(plant=>...), related: plants.map(plant=>...) }
		return {
			// first iteration, return a static resposne
			content: [
				{
					id: "a30f69fa-373d-40ed-8752-4bb444d7d074",
					ref: "/post/a30f69fa-373d-40ed-8752-4bb444d7d074"
				},
				{
					id: "6025ec4c-25e8-47d9-95d6-d3073f30aaad",
					ref: "/post/6025ec4c-25e8-47d9-95d6-d3073f30aaad"
				},
				{ 	id: "36d1c267-f979-4811-b432-8b0fbab07f8f",
					ref: "/post/36d1c267-f979-4811-b432-8b0fbab07f8f" 
				},
				{ 
					id: "fed2f433-aa41-4f69-a9c9-0a2be10d8c1d",
					ref: "/post/fed2f433-aa41-4f69-a9c9-0a2be10d8c1d" 
				}
			],
			related: {
				"/post/a30f69fa-373d-40ed-8752-4bb444d7d074": {
					id: "a30f69fa-373d-40ed-8752-4bb444d7d074",
					content: {
						"title": "My first plant",
						"author": "Alice",
						"content": "Just got a lovely succulent today! Excited to see it grow.",
						"date": "2025-09-17",
						"image_ref": "https://arboretum.harvard.edu/?keyword=730-90*B&amp;search_type=indiv_img&amp;image_key=8ae53d09b27254047f4b5ca861b452ed&amp;image_seq=1&amp;from=sample"
					},
					links: {
						self: "/post/a30f69fa-373d-40ed-8752-4bb444d7d074"
					}
				},
				"/post/6025ec4c-25e8-47d9-95d6-d3073f30aaad": {
					id: "6025ec4c-25e8-47d9-95d6-d3073f30aaad",
					content: {
						"title": "Growing herbs indoors",
						"author": "Bob",
						"content": "Mint and basil are thriving on my windowsill. Fresh herbs every day!",
						"date": "2025-09-16",
						"image_ref": "https://arboretum.harvard.edu/plants/image-search/?keyword=408-91*A&sort=image_date&image_per_page=100&page_number=1&plant_nonce=2c34bd0283#"
					},
					links: {
						self: "/post/6025ec4c-25e8-47d9-95d6-d3073f30aaad"
					}
				},
				"/post/36d1c267-f979-4811-b432-8b0fbab07f8f": {
					id: "36d1c267-f979-4811-b432-8b0fbab07f8f",
					content: {
						"title": "My outdoor garden",
						"author": "Carol",
						"content": "Planting new flowers this weekend. Can't wait to see the blooms!",
						"date": "2025-09-15",
						"image_ref": "https://labs.arboretum.harvard.edu/plant/img/aaimg/215dd1db35a2e2afdfcf2f58a09359b9.mid_200.jpg",
					},
					links: {
						self: "/post/36d1c267-f979-4811-b432-8b0fbab07f8f"
					}
				},
				"/post/fed2f433-aa41-4f69-a9c9-0a2be10d8c1d": {
					id: "fed2f433-aa41-4f69-a9c9-0a2be10d8c1d",
					content: {
						"title": "Repotting my fern",
						"author": "Eve",
						"content": "Moved my fern to a bigger pot. Hope it enjoys the space!",
						"date": "2025-09-13",
						"image_ref": "https://labs.arboretum.harvard.edu/plant/img/aaimg/db81883a3c31a9e2f0a36eafa58519fb.mid_200.jpg"
					},
					links: {
						self: "/post/fed2f433-aa41-4f69-a9c9-0a2be10d8c1d"
					}
				}
			},
			links: { 
				self: "/feed"
			}
		}
	}
}