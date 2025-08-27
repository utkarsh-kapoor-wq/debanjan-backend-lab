exports.data = {
	user: {
		name: "ron",
		age: 30
	},
	settings: {
		theme: "dark",
		notifications: true
	}
};

exports.greet = function(name) {
	return `Hello, ${name}!`;
};
