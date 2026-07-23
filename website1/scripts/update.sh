@'
#!/bin/sh
set -eu

create_or_update_page() {
  slug="$1"
  title="$2"
  file="$3"
  template="$4"

  page_id="$(wp post list --post_type=page --name="$slug" --field=ID --format=ids)"
  content="$(cat "$file")"

  if [ -n "$page_id" ]; then
    wp post update "$page_id" --post_title="$title" --post_content="$content" --post_status=publish >/dev/null
  else
    page_id="$(wp post create --post_type=page --post_name="$slug" --post_title="$title" --post_content="$content" --post_status=publish --porcelain)"
  fi

  wp post meta update "$page_id" _wp_page_template "$template" >/dev/null || true
}

create_or_update_post() {
  slug="$1"
  title="$2"
  file="$3"

  post_id="$(wp post list --post_type=post --name="$slug" --field=ID --format=ids)"
  content="$(cat "$file")"

  if [ -n "$post_id" ]; then
    wp post update "$post_id" --post_title="$title" --post_content="$content" --post_status=publish >/dev/null
  else
    wp post create --post_type=post --post_name="$slug" --post_title="$title" --post_content="$content" --post_status=publish >/dev/null
  fi
}

create_or_update_page "home" "Home" "/home/ubuntu/seed/home.html" "default"
create_or_update_page "about" "About" "/home/ubuntu/seed/about.html" "page-about.html"
create_or_update_page "ministries" "Ministries" "/home/ubuntu/seed/ministries.html" "page-ministries.html"
create_or_update_page "youth" "Youth" "/home/ubuntu/seed/youth.html" "page-youth.html"
create_or_update_page "branches" "Branches" "/home/ubuntu/seed/branches.html" "page-branches.html"
create_or_update_page "pastors-ministers" "Pastors & Ministers" "/home/ubuntu/seed/pastors.html" "page-pastors.html"
create_or_update_page "watch-sermons" "Watch Sermons" "/home/ubuntu/seed/watch.html" "page-watch.html"
create_or_update_page "contact" "Contact" "/home/ubuntu/seed/contact.html" "page-contact.html"
create_or_update_page "plan-your-visit" "Plan Your Visit" "/home/ubuntu/seed/visit.html" "page-plan-visit.html"
create_or_update_page "articles" "Articles" "/home/ubuntu/seed/articles.html" "default"

create_or_update_page "chadwell-heath" "Chadwell Heath" "/home/ubuntu/seed/branch-chadwell-heath.html" "page-branch.html"
create_or_update_page "chelmsford" "Chelmsford" "/home/ubuntu/seed/branch-chelmsford.html" "page-branch.html"
create_or_update_page "harlow" "Harlow" "/home/ubuntu/seed/branch-harlow.html" "page-branch.html"
create_or_update_page "basildon" "Basildon" "/home/ubuntu/seed/branch-basildon.html" "page-branch.html"
create_or_update_page "south-london" "South London" "/home/ubuntu/seed/branch-south-london.html" "page-branch.html"

home_id="$(wp post list --post_type=page --name=home --field=ID --format=ids)"
blog_id="$(wp post list --post_type=page --name=articles --field=ID --format=ids)"

wp option update show_on_front page >/dev/null
wp option update page_on_front "$home_id" >/dev/null
wp option update page_for_posts "$blog_id" >/dev/null

create_or_update_post "weekly-read-faith-in-london" "Weekly Read: Faith in London" "/home/ubuntu/seed/post-faith-in-london.html"
create_or_update_post "church-update-summer-prayer" "Church Update: Summer Prayer Evenings" "/home/ubuntu/seed/post-summer-prayer.html"
create_or_update_post "youth-devotional-walking-together" "Youth Devotional: Walking Together" "/home/ubuntu/seed/post-youth-devotional.html"

echo "Seed content applied."
'@ | Set-Content "C:\Projects\LPC-Website\scripts\wp\update.sh"
