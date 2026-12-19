// ADD OR EDIT SONGS HERE.
// Each song: id (no spaces), title, and lyrics.
// In lyrics, a blank line starts a new stanza.
// A line like [Chorus] at the top of a stanza becomes a small label.
// Unlabeled stanzas are numbered as verses; add  verseNumbers: false  to turn that off.
const SONGS = [
  {
    id: "silent-night",
    title: "Silent Night",
    lyrics: `
Silent night, holy night
All is calm, all is bright
Round yon virgin, mother and child
Holy infant so tender and mild
Sleep in heavenly peace
Sleep in heavenly peace

Silent night, holy night
Shepherds quake at the sight
Glories stream from heaven afar
Heavenly hosts sing Alleluia
Christ the Savior is born
Christ the Savior is born

Silent night, holy night
Son of God, love's pure light
Radiant beams from thy holy face
With the dawn of redeeming grace
Jesus, Lord, at thy birth
Jesus, Lord, at thy birth
`
  },
  {
    id: "jingle-bells",
    title: "Jingle Bells",
    lyrics: `
Dashing through the snow
In a one-horse open sleigh
O'er the fields we go
Laughing all the way
Bells on bobtail ring
Making spirits bright
What fun it is to ride and sing
A sleighing song tonight!

[Chorus]
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh!

A day or two ago
I thought I'd take a ride
And soon Miss Fanny Bright
Was seated by my side
The horse was lean and lank
Misfortune seemed his lot
He got into a drifted bank
And we, we got upsot

[Chorus]
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh!

A day or two ago
The story I must tell
I went out on the snow
And on my back I fell
A gent was riding by
In a one-horse open sleigh
He laughed as there I sprawling lie
But quickly drove away

[Chorus]
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh!

Now the ground is white
Go it while you're young
Take the girls tonight
And sing this sleighing song
Just get a bobtailed bay
Two forty as his speed
Hitch him to an open sleigh
And crack! you'll take the lead

[Chorus]
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells
Jingle all the way
Oh! what fun it is to ride
In a one-horse open sleigh!
`
  },
  {
    id: "deck-the-halls",
    title: "Deck the Halls",
    lyrics: `
Deck the halls with boughs of holly
Fa la la la la, la la la la
'Tis the season to be jolly
Fa la la la la, la la la la
Don we now our gay apparel
Fa la la, la la la, la la la
Troll the ancient Yuletide carol
Fa la la la la, la la la la

See the blazing Yule before us
Fa la la la la, la la la la
Strike the harp and join the chorus
Fa la la la la, la la la la
Follow me in merry measure
Fa la la, la la la, la la la
While I tell of Yuletide treasure
Fa la la la la, la la la la

Fast away the old year passes
Fa la la la la, la la la la
Hail the new, ye lads and lasses
Fa la la la la, la la la la
Sing we joyous, all together
Fa la la, la la la, la la la
Heedless of the wind and weather
Fa la la la la, la la la la
`
  },
  {
    id: "joy-to-the-world",
    title: "Joy to the World",
    lyrics: `
Joy to the world! the Lord is come
Let earth receive her King
Let every heart prepare Him room
And heaven and nature sing
And heaven and nature sing
And heaven, and heaven, and nature sing

Joy to the world! the Savior reigns
Let men their songs employ
While fields and floods, rocks, hills and plains
Repeat the sounding joy
Repeat the sounding joy
Repeat, repeat the sounding joy

No more let sins and sorrows grow
Nor thorns infest the ground
He comes to make His blessings flow
Far as the curse is found
Far as the curse is found
Far as, far as the curse is found

He rules the world with truth and grace
And makes the nations prove
The glories of His righteousness
And wonders of His love
And wonders of His love
And wonders, wonders of His love
`
  },
  {
    id: "hark-the-herald",
    title: "Hark! The Herald Angels Sing",
    lyrics: `
Hark! the herald angels sing
"Glory to the newborn King
Peace on earth and mercy mild
God and sinners reconciled!"
Joyful, all ye nations rise
Join the triumph of the skies
With the angelic host proclaim
"Christ is born in Bethlehem!"
Hark! the herald angels sing
"Glory to the newborn King!"

Christ, by highest heaven adored
Christ, the everlasting Lord
Late in time behold Him come
Offspring of a virgin's womb
Veiled in flesh the Godhead see
Hail the incarnate Deity
Pleased as man with man to dwell
Jesus, our Emmanuel
Hark! the herald angels sing
"Glory to the newborn King!"

Hail the heaven-born Prince of Peace!
Hail the Sun of Righteousness!
Light and life to all He brings
Risen with healing in His wings
Mild He lays His glory by
Born that man no more may die
Born to raise the sons of earth
Born to give them second birth
Hark! the herald angels sing
"Glory to the newborn King!"
`
  },
  {
    id: "o-come-all-ye-faithful",
    title: "O Come, All Ye Faithful",
    lyrics: `
O come, all ye faithful
Joyful and triumphant
O come ye, O come ye to Bethlehem
Come and behold Him
Born the King of angels

[Refrain]
O come, let us adore Him
O come, let us adore Him
O come, let us adore Him
Christ the Lord

Sing, choirs of angels
Sing in exultation
Sing, all ye citizens of heaven above
Glory to God
In the highest

[Refrain]
O come, let us adore Him
O come, let us adore Him
O come, let us adore Him
Christ the Lord

Yea, Lord, we greet Thee
Born this happy morning
Jesus, to Thee be all glory given
Word of the Father
Now in flesh appearing

[Refrain]
O come, let us adore Him
O come, let us adore Him
O come, let us adore Him
Christ the Lord

We'll praise Your name forever
We'll praise Your name forever
We'll praise Your name forever
Christ the Lord
`
  },
  {
    id: "we-wish-you",
    title: "We Wish You a Merry Christmas",
    lyrics: `
We wish you a merry Christmas
We wish you a merry Christmas
We wish you a merry Christmas
And a happy New Year!

[Chorus]
Good tidings we bring
To you and your kin
Good tidings for Christmas
And a happy New Year!

Oh, bring us some figgy pudding
Oh, bring us some figgy pudding
Oh, bring us some figgy pudding
And bring it right here!

[Chorus]
Good tidings we bring
To you and your kin
Good tidings for Christmas
And a happy New Year!

We won't go until we get some
We won't go until we get some
We won't go until we get some
So bring it right here!

[Chorus]
Good tidings we bring
To you and your kin
Good tidings for Christmas
And a happy New Year!
`
  },
  {
    id: "away-in-a-manger",
    title: "Away in a Manger",
    lyrics: `
Away in a manger, no crib for a bed
The little Lord Jesus laid down His sweet head
The stars in the bright sky looked down where He lay
The little Lord Jesus asleep on the hay

The cattle are lowing, the baby awakes
But little Lord Jesus, no crying He makes
I love Thee, Lord Jesus, look down from the sky
And stay by my cradle till morning is nigh

Be near me, Lord Jesus, I ask Thee to stay
Close by me forever, and love me, I pray
Bless all the dear children in Thy tender care
And fit us for heaven, to live with Thee there
`
  },
  {
    id: "angels-we-have-heard",
    title: "Angels We Have Heard on High",
    lyrics: `
Angels we have heard on high
Sweetly singing o'er the plains
And the mountains in reply
Echoing their joyous strains

[Refrain]
Gloria in excelsis Deo
Gloria in excelsis Deo

Shepherds, why this jubilee?
Why your joyous strains prolong?
What the gladsome tidings be
Which inspire your heavenly song?

[Refrain]
Gloria in excelsis Deo
Gloria in excelsis Deo

Come to Bethlehem and see
Him whose birth the angels sing
Come, adore on bended knee
Christ the Lord, the newborn King

[Refrain]
Gloria in excelsis Deo
Gloria in excelsis Deo
`
  },
  {
    id: "the-first-noel",
    title: "The First Noel",
    lyrics: `
The first Noel the angel did say
Was to certain poor shepherds in fields as they lay
In fields where they lay keeping their sheep
On a cold winter's night that was so deep

[Refrain]
Noel, Noel, Noel, Noel
Born is the King of Israel

They looked up and saw a star
Shining in the east beyond them far
And to the earth it gave great light
And so it continued both day and night

[Refrain]
Noel, Noel, Noel, Noel
Born is the King of Israel

And by the light of that same star
Three wise men came from country far
To seek for a King was their intent
And to follow the star wherever it went

[Refrain]
Noel, Noel, Noel, Noel
Born is the King of Israel

This star drew nigh to the northwest
O'er Bethlehem it took its rest
And there it did both stop and stay
Right over the place where Jesus lay

[Refrain]
Noel, Noel, Noel, Noel
Born is the King of Israel

Then entered in those wise men three
Full reverently upon their knee
And offered there in His presence
Their gold and myrrh and frankincense

[Refrain]
Noel, Noel, Noel, Noel
Born is the King of Israel

Then let us all with one accord
Sing praises to our heavenly Lord
That hath made heaven and earth of naught
And with His blood mankind hath bought

[Refrain]
Noel, Noel, Noel, Noel
Born is the King of Israel
`
  },
  {
    id: "twelve-days",
    title: "The Twelve Days of Christmas",
    verseNumbers: false,
    lyrics: `
On the first day of Christmas
My true love gave to me
A partridge in a pear tree

On the second day of Christmas…

[The twelve gifts]
1. A partridge in a pear tree
2. Two turtle doves
3. Three French hens
4. Four calling birds
5. Five gold rings
6. Six geese a-laying
7. Seven swans a-swimming
8. Eight maids a-milking
9. Nine ladies dancing
10. Ten lords a-leaping
11. Eleven pipers piping
12. Twelve drummers drumming
`
  },
  {
    id: "go-tell-it",
    title: "Go, Tell It on the Mountain",
    lyrics: `
[Refrain]
Go, tell it on the mountain
Over the hills and everywhere
Go, tell it on the mountain
That Jesus Christ is born

While shepherds kept their watching
O'er silent flocks by night
Behold, throughout the heavens
There shone a holy light

[Refrain]
Go, tell it on the mountain
Over the hills and everywhere
Go, tell it on the mountain
That Jesus Christ is born

The shepherds feared and trembled
When lo! above the earth
Rang out the angel chorus
That hailed our Savior's birth

[Refrain]
Go, tell it on the mountain
Over the hills and everywhere
Go, tell it on the mountain
That Jesus Christ is born

Down in a lowly manger
The humble Christ was born
And God sent us salvation
That blessed Christmas morn

[Refrain]
Go, tell it on the mountain
Over the hills and everywhere
Go, tell it on the mountain
That Jesus Christ is born
`
  },
  {
    id: "angels-from-the-realms",
    title: "Angels from the Realms of Glory",
    lyrics: `
Angels from the realms of glory
Wing your flight o'er all the earth
Ye who sang creation's story
Now proclaim Messiah's birth

[Refrain]
Come and worship, come and worship
Worship Christ, the newborn King

Shepherds, in the field abiding
Watching o'er your flocks by night
God with man is now residing
Yonder shines the infant light

[Refrain]
Come and worship, come and worship
Worship Christ, the newborn King

Saints, before the altar bending
Watching long in hope and fear
Suddenly the Lord, descending
In His temple shall appear

[Refrain]
Come and worship, come and worship
Worship Christ, the newborn King
`
  },
  {
    id: "what-child-is-this",
    title: "What Child Is This",
    lyrics: `
What Child is this, who, laid to rest
On Mary's lap is sleeping?
Whom angels greet with anthems sweet
While shepherds watch are keeping?

[Refrain]
This, this is Christ the King
Whom shepherds guard and angels sing
Haste, haste to bring Him laud
The Babe, the Son of Mary

Why lies He in such mean estate
Where ox and ass are feeding?
Good Christians, fear, for sinners here
The silent Word is pleading

[Refrain]
Nails, spear shall pierce Him through
The cross be borne for me, for you
Hail, hail the Word made flesh
The Babe, the Son of Mary

So bring Him incense, gold and myrrh
Come, peasant, king, to own Him
The King of kings salvation brings
Let loving hearts enthrone Him

[Refrain]
This, this is Christ the King
Whom shepherds guard and angels sing
Haste, haste to bring Him laud
The Babe, the Son of Mary
`
  }
];
