db.users.insertMany([
  {
    username: "SallySmith",
    first_name: "Sally",
    last_name: "Smith"
  },
  {
    username: "JimmyHagen",
    full_name: {
      first: "Jimmy",
      last: "Hagen"
    }
  }
]);


db.posts.insertMany([
  {
    username: "SallySmith",
    title: "Passes out at party",
    body: "Wakes up early and cleans house"
  },
  {
    username: "SallySmith",
    title: "Buys a House",
    body: "Living in a new neighborhood now"
  },
  {
    username: "SallySmith",
    title: "Reports a bug in your code",
    body: "Sends you a Pull Request"
  },
  {
    username: "JimmyHagen",
    title: "Borrows something",
    body: "Returns it when he is done"
  },
  {
    username: "JimmyHagen",
    title: "Borrows everything",
    body: "The end"
  },
  {
    username: "JimmyHagen",
    title: "Forks your repo on github",
    body: "Sets to private"
  }
]);


const post1 = db.posts.findOne({ title: "Borrows something" });
const post2 = db.posts.findOne({ title: "Borrows everything" });
const post3 = db.posts.findOne({ title: "Forks your repo on github" });
const post4 = db.posts.findOne({ title: "Passes out at party" });
const post5 = db.posts.findOne({ title: "Reports a bug in your code" });


db.comments.insertMany([
  {
    username: "SallySmith",
    comment: "Hope you got a good deal!",
    post: post1._id
  },
  {
    username: "SallySmith",
    comment: "What's mine is yours!",
    post: post2._id
  },
  {
    username: "SallySmith",
    comment: "Don't violate the licensing agreement!",
    post: post3._id
  },
  {
    username: "JimmyHagen",
    comment: "It still isn't clean",
    post: post4._id
  },
  {
    username: "JimmyHagen",
    comment: "Denied your PR cause I found a hack",
    post: post5._id
  }
]);
