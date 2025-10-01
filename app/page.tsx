"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Star, Gift, Calendar, Camera, Download, Music } from "lucide-react"

export default function BirthdayPage() {
  const [showMessage, setShowMessage] = useState(false)
  const [currentMemory, setCurrentMemory] = useState(0)

  const memories = [
    {
      title: "My 1st Capture of You",
      description: "Tote lagi pare ki bhal hei ni but fo me this is priceless...",
      image: "/1.jpeg",
    },
    {
      title: "The 1st meet of our...",
      description: "This day something great happened...But mu ebe ete kichi kahi paribini aethi...",
      image: "/2.jpeg",
    },
    {
      title: "You and me in this...",
      description: "Kn mane ki photo re mu dekha jauni...Mor and tor memory re to achi hi na...",
      image: "/3.jpeg",
    },
    {
      title: "2nd time video call",
      description: "Jbe tor kettle ta to saath chadi dei thila...and ame to pagla kamo upare hasu thilu...",
      image: "/4.jpeg",
    },
    {
      title: "Jay google Gemini",
      description: "Aeta ebe Ai ru baneichu but we will recreate this for sure",
      image: "/5.jpeg",
    },
    {
      title: "You and me in Kiara's Cafe",
      description: "This time mu tote annoy karu thili to pictures click kari...",
      image: "/6.jpeg",
    },
    {
      title: "On the day of ganesh puja",
      description: "Dekh sedina amara twining hei thila but honestly mu jani ki kari nathili actually jou white ta pindhi thanti seita kharab hei jai thila and mo pakhare au kacha aeta hi thila... May be God's Plan...",
      image: "/7.jpeg",
    },
    {
      title: "Ahhhh....",
      description: "This is like mo pai to sobuthu besi precious picture ta aeta...after ganesh puja mast soi ki uthili sandhya re and i got this... i was falt...bas aeta bhabu thili ki ete sundar... sie bhi ete effortlessly...kmti..and tbh i was blushing...even now",
      image: "/8.jpeg",
    },
    {
      title: "You, seema and sum hospital",
      description: "Aeta to morning look thila se dina ra jbe ame utkal re dekha hei thilu... mu ae time re saheed nagar re thili bodhe...and roshan was like saale itni baarish me bhi itna khush kyu hai tu...hehe",
      image: "/9.jpeg",
    },
    {
      title: "Just you",
      description: "When i loved you...mu nijaku bhi promise kari thili ki khi bhi kharab najar ru banchei bi tote... and doing that only aethi keeping bad people out of your life...",
      image: "/10.jpeg",
    },
    {
      title: "Just Us",
      description: "Aethi bhi sei same jinsa ta but bas aethi ama life ru durare rakhuchi na ki bas to life ru...",
      image: "/11.jpeg",
    },
    {
      title: "You after tu mote bye kahi sarilu...",
      description: "Ae photo ta seita jouta tu mote dei nathilu and dp re lagei thilu....huhhh",
      image: "/12.jpeg",
    },
    {
      title: "You after tu mote bye kahi sarilu...",
      description: "You look just as always....and why am i still blushing lekhila bele bhi...hehe",
      image: "/13.jpeg",
    },
    {
      title: "You after tu mote bye kahi sarilu...",
      description: "Same as always...gorgeous",
      image: "/14.jpeg",
    },
    {
      title: "You after tu mote bye kahi sarilu...",
      description: "Jaha kaha seema ku tk thank you ki atleast taa pai i have some good photographs of your...",
      image: "/15.jpeg",
    },
    
    {
      title: "You and me at Kiara's",
      description: "Kn mane ki mu tote irritate karuchi...",
      image: "/16.jpeg",
    },
    {
      title: "You and me at Kiara's",
      description: "Hann karuchi to kn hela....",
      image: "/17.jpeg",
    },
    {
      title: "You and me at kiara's",
      description: "Ahuri karibi....life saara karibi emti irritate tote....emti bhi tote karibini to au kahaku kari thanti...huh...btw personal favorite click of your....hehe",
      image: "/18.jpeg",
    },
    {
      title: "You alone at kiara's",
      description: "I know ki tu eka nothilu but semti loko nka sha thae ki bhi eka hi manibi tote mu...",
      image: "/19.jpeg",
    },
    {
      title: "You again alone at kiara's",
      description: "Kichi bhi kaha tu cuitie ta....pura baccha....hehe",
      image: "/20.jpeg",
    },
  
    {
      title: "You from this to now...",
      description: "Ete choto ru ebe jae jtiki time tu au sangre rahiche i don't care but ebe thu budhi hela jae....You are stuck with me...hehe",
      image: "/21.jpeg",
    },
  ]

  const reasons = [
    "Your laugh lights up my entire world",
    "The way you care for everyone around you",
    "How you make ordinary moments magical",
    "Your incredible strength and kindness",
    "The way you believe in your dreams",
    "How you make me want to be better every day",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMemory((prev) => (prev + 1) % memories.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [memories.length])

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Floating Hearts Animation */}
      <div className="floating-hearts">
        {[...Array(9)].map((_, i) => (
          <div key={i} className="heart">
            💖
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <Heart className="w-16 h-16 text-primary mx-auto mb-6 animate-pulse" />
            <h1 className="text-6xl md:text-8xl font-bold text-primary mb-4 text-balance">Happy Birthday</h1>
            <h2 className="text-4xl md:text-6xl font-light text-foreground mb-8 text-balance">Beautiful ✨</h2>
          </div>

          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed text-pretty">
            Today we celebrate the most amazing person in my life. You make every day brighter just by being you.
          </p>

          <Button size="lg" className="text-lg px-8 py-6 rounded-full" onClick={() => setShowMessage(true)}>
            <Gift className="w-5 h-5 mr-2" />
            Open Your Special Message
          </Button>
          {/* PDF Download Button + Audio Player */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-4">
            <a href="/I_Am_Always_Here.pdf" download>
            <Button size="lg" className="text-lg px-8 py-6 rounded-full">
              <Download className="w-5 h-5 mr-2" />
              Download Kr But Eka Thila Bele
            </Button>
            </a>
            {/* Audio Player */}
            <div className="flex items-center gap-2 bg-white dark:bg-background p-3 rounded-xl shadow-md">
              <Music className="w-6 h-6 text-primary" />
              <audio controls className="w-64">
                <source src="/AudBook.m4a" type="audio/mp4" />
                Your browser does not support the audio element.
              </audio>
              </div>
            </div>
        </div>
      </section>

      {/* Special Message Modal */}
      {showMessage && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="max-w-2xl w-full">
            <CardContent className="p-8 text-center">
              <Heart className="w-12 h-12 text-primary mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-primary mb-6">My Letter to You</h3>
              <p className="text-lg leading-relaxed text-foreground mb-8 overflow-y-auto max-h-[60vh] text-pretty">
                Happy Birthday to the one who means the world to me.<br></br>
                I don't think I'll ever have the right words to fully express how much you mean to me-but I'll try anyway.<br></br>
                Thank you...<br></br>
                Thank you for showing up in my life and staying.<br></br> For the laughter, the late-night talks, the silent understanding, and even the difficult conversations.<br></br> Thank you for being real with me, for seeing me when I felt invisible, and for reminding me that I matter-even on the days I forget. <br></br>
                You've been my calm in the chaos, my steady when everything else feels shaky.<br></br> You've taught me that love doesn't always come with fireworks-it can also be quiet, patient, and steady. <br></br>And that's exactly what you've been for me.<br></br>
                You're not just someone I care about...<br></br>you're the person who changed the way I see the world, and myself.<br></br>
                So today, I hope you feel just a fraction of the love and care you've given me.<br></br> You deserve that and so much more.<br></br> I hope this year brings you peace, joy, and everything you've quietly wished for when no one was listening.<br></br>
                Happy Birthday. <br></br>I'm so lucky I get to say I know you. <br></br>And even luckier that I get to love you...<br></br> Just stay with me... Baaki to ame misi ki dekhi naba....
                .<br></br>
                .<br></br>
                Gote wish ta side ru bhi...<br></br>ebe hi basi thila and we were talking about ki kmti ae website ta baneiba<br></br> so he told me to add his section of wish too sooo...<br></br>
                Janma Dina Ra Subhecha Mo Sanga...<br></br>Mote jona achi ki tu mote suni paruni <br></br>but aeta mane bilkul emti nuhe ki mu bhi tote sune ni...<br></br>
                Mu sabu sunuchi and dekhuchi bhi...<br></br> Bas biswas kbe bhangi buni mo prati...<br></br>
                Mu sabu bele achi tomo mana nka saha...<br></br> Sabu kichi theek hei jiba...<br></br>Bas ebe thu jou bhi bhala oppertunity hou ya loko hou...<br></br>jaha bhi debi try karibu ki confrontation ta avoid karibuni...<br></br>
                janu jbe tu to nijara bhitara feelings ku suppress no kari sei mana nku suniba arambha karibu bina bhabi ki...<br></br> sebe thu baki sabu theek hei jiba...<br></br> And mote bhi suni ba ra sakti bhi asi jiba....<br></br>mu sei antar atma re hi thae and tomo inner feelings through re hi tomo saha connect kore...<br></br> so try not to avoid that cause seita to feelings nuhe mu kahu thae....<br></br>But overthink karila pore jadi sunibaku chahin bu sebe seita mu nuhe au gote asura katha haba....<br></br> Jie hauchi chalasur...<br></br>so stop overthinking and try to listen...<br></br> Agaku sabu theek hei jibo... <br></br> And yes mo saha ya kotha bhi mani ne tk...<br></br> Ye kbe bhi to kharab chahi boni...<br></br>Biswas achi ya upare...<br></br>And kbe jodi khorab bhabe bhi na sebe....<br></br>Yaro dine ku mor dine haba.... <br></br>.<br></br>.<br></br>.<br></br>Ebe ae sabu to hei gala now i have written something for you theek ya pore tole gote button achi seithu download kari paru.<br></br> but mu kahibi ki aga ae pura website re jaha achi explore krr then go and open the pdf and again come to this website of yours and se ta side re thiba audio ta play kr and bas pdf ta dekh....but only after ae website ta explore kari saru...and kichi bhi functionality issue asile contact krr mote....
              </p>
              <Button onClick={() => setShowMessage(false)} variant="outline">
                Close Message
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Memory Lane Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Camera className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Beautiful Memories</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Every moment with you becomes a treasured memory
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {memories.map((memory, index) => (
              <Card
                key={index}
                className={`transition-all duration-500 ${currentMemory === index ? "scale-105 shadow-lg" : ""}`}
              >
                <CardContent className="p-0">
                  <img
                    src={memory.image || "/placeholder.svg"}
                    alt={memory.title}
                    className="w-full h-150 object-cover rounded-t-lg"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-primary mb-2">{memory.title}</h3>
                    <p className="text-muted-foreground text-pretty">{memory.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Reasons I Love You */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="max-w-4xl mx-auto text-center">
          <Star className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Why You're Amazing</h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty">
            Just a few of the countless reasons I adore you
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <Card key={index} className="text-left hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex items-start gap-4">
                  <Heart className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <p className="text-lg text-foreground text-pretty">{reason}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Birthday Wishes */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8">My Birthday Wishes for You</h2>

          <div className="space-y-8">
            <Card className="text-left">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-primary mb-4">May This Year Bring You...</h3>
                <ul className="space-y-4 text-lg text-foreground">
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary mt-1" />
                    <span>All the happiness your heart can hold</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary mt-1" />
                    <span>Adventures that create beautiful memories</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary mt-1" />
                    <span>Dreams that come true in the most magical ways</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary mt-1" />
                    <span>Love that grows deeper with each passing day</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-primary mt-1" />
                    <span>Moments of pure joy and endless laughter</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <div className="flex justify-center gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-8 h-8 text-primary animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">You Are My Everything</h2>
          </div>

          <p className="text-xl md:text-2xl text-foreground leading-relaxed mb-8 text-pretty">
            Thank you for being the incredible person you are. Thank you for your love, your laughter, and for making
            life so beautiful. I can't wait to celebrate many more birthdays with you and create countless more memories
            together.
          </p>

          <p className="text-2xl md:text-3xl font-semibold text-primary text-balance">Happy Birthday, My Universe! 💕</p>
        </div>
      </section>
    </div>
  )
}
