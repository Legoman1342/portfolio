next build
cd out

mkdir programming
mv programming.html programming/index.html

mkdir music
mv music.html music/index.html

mkdir contact
mv contact.html contact/index.html

echo "Copying new files..."
rsync -a ./ lex@mail.datdec.com:/home/lex/lex.datdec.com/ROOT/
echo "Done!"