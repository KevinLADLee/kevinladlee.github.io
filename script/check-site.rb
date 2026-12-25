# Run after Jekyll builds the site. Publication search terms live in URL fragments.
require "nokogiri"
require "uri"

Dir.chdir(File.expand_path("../_site", __dir__))
errors = []
check = lambda do |source, url|
  next if url.empty? || url.start_with?("#", "//") || url.match?(/\A[a-z][\w+.-]*:/i)

  path = URI::DEFAULT_PARSER.unescape(url.split(/[?#]/, 2).first)
  next if path.empty?

  target = path.start_with?("/") ? ("." + path) : File.join(File.dirname(source), path)
  target = File.join(target, "index.html") if path.end_with?("/")
  errors << "#{source} links to missing #{url}" unless File.file?(target)
end

pages = Dir["**/*.html"]
%w[index.html projects/index.html publications/index.html cv/index.html news/index.html].each do |page|
  errors << "Missing #{page}" unless pages.include?(page)
end

pages.each do |page|
  document = Nokogiri::HTML5(File.read(page))
  # The contact address should only appear after the visitor opens the email control.
  if document.at_css('a[href^="mailto:"]') || document.at_css("body").text.match?(/[\w.+-]+@[\w.-]+\.[a-z]{2,}\b/i)
    errors << "Exposed email address in #{page}"
  end
  document.css("[href], [src], [poster], [srcset]").each do |element|
    %w[href src poster].each do |attribute|
      check.call(page, element[attribute]) if element[attribute]
    end
    element["srcset"].to_s.split(",").each { |item| check.call(page, item.split.first.to_s) }
  end
end

Dir["assets/js/*.js"].each do |file|
  File.read(file).scan(/^import .*?from ["'](\..+?)["']/) { |url| check.call(file, url.first) }
end
Dir["assets/css/*.css"].each do |file|
  File.read(file).scan(/url\(["']?([^"')]+)["']?\)/) { |url| check.call(file, url.first) }
end

abort errors.uniq.join("\n") unless errors.empty?
puts "Checked links and assets on #{pages.size} pages."
