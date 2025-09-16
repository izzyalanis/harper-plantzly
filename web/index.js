const { createApp, ref } = Vue
console.log(axios);

createApp({
  setup() {
	const message = ref('Hello vue!')
	const posts = ref([
		{ "id": 1, "ref": "/foo/bar" },
		{ "id": 2, "ref": "/baz/bing" }
	])

	return {
	  message, posts
	}
  }
}).mount('#app')