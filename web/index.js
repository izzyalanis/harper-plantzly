const { createApp, ref } = Vue



createApp({
  setup() {
	const message = ref('Hello Enthusiast!')
	const feed = ref({
		content: [],
		related: {}
	})

	const fetchFeedData = async () => {
		// Call the feed api
		feed.value = await axios.get('/Feed').then(response=>{
			return response.data
		});
	}

	fetchFeedData()

	return {
	  message, feed
	}
  }
}).mount('#app')