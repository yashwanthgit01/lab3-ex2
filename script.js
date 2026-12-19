const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profile_img = document.getElementById('profile_img');
const name = document.getElementById('name');
const date = document.getElementById('date');

const animated_bgs = document.querySelectorAll('.animated-bg');
const animated_bg_texts = document.querySelectorAll('.animated-bg-text');

// Simulate a 2.5-second loading delay before showing actual content
setTimeout(getData, 2500);

function getData() {
  header.innerHTML =
    '<img src="https://static0.pocketlintimages.com/wordpress/wp-content/uploads/162515-laptops-review-hands-on-review-image1-rq74bzfcht.jpg?q=50&fit=crop&w=1600&h=900&dpr=1.5" alt="Laptop" />';
  title.innerHTML = 'Lorem ipsum dolor sit amet';
  excerpt.innerHTML =
    'Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore perferendis';
  profile_img.innerHTML =
    '<img src="https://img.magnific.com/free-photo/portrait-white-man-isolated_53876-40306.jpg?semt=ais_hybrid&w=740&q=80" alt="John Doe" />';
  name.innerHTML = 'John Doe';
  date.innerHTML = 'Oct 08, 2020';

  // Remove the shimmer placeholder classes once data loads
  animated_bgs.forEach((bg) => bg.classList.remove('animated-bg'));
  animated_bg_texts.forEach((bg) => bg.classList.remove('animated-bg-text'));
}
