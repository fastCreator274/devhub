
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faCoffee, faDatabase, faLightbulb, faMobileAlt } from "@fortawesome/free-solid-svg-icons";
import { Camera, Lightbulb, Webcam} from "lucide-react";
const About = ()=>{

    return(
        <section id="about" className="p-6 py-12">
            <p className="text-gray-600 font-san text-sm">ABOUT US</p>
            <h2 className="font-sans font-bold text-1xl text-gray-900 mt-2">Who Am I?</h2>
            <p>Hi I'm Jackson Ford On her way she met a copy. The copy warned the Little Blind Text,
                 that where it came from it would have been rewritten a thousand times and everything 
                 that was left from its origin would be the word "and" and the Little Blind 
                Text should turn around and return to its own, safe country.
            </p>
                <p>Even the all-powerful Pointing has no control about the blind texts 
                    it is an almost unorthographic life One day however a small line of blind
                     text by the name of Lorem 
                    Ipsum decided to leave for the far World of Grammar.
            </p>
             {/* Services Section */}
        <section className="mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white shadow p-6 rounded-lg text-center hover:shadow-lg transition">
              <FontAwesomeIcon icon={faLightbulb} className="text-blue-500 text-4xl mb-4" />
              <h3 className="font-semibold">Graphic Design</h3>
            </div>

            <div className="bg-white shadow p-6 rounded-lg text-center hover:shadow-lg transition">
              <FontAwesomeIcon icon={faCode} className="text-red-500 text-4xl mb-4" />
              <h3 className="font-semibold">Web Design</h3>
            </div>

            <div className="bg-white shadow p-6 rounded-lg text-center hover:shadow-lg transition">
              <FontAwesomeIcon icon={faDatabase} className="text-yellow-500 text-4xl mb-4" />
              <h3 className="font-semibold">Software</h3>
            </div>

            <div className="bg-white shadow p-6 rounded-lg text-center border-b-indigo-950 hover:shadow-lg transition">
              <FontAwesomeIcon icon={faMobileAlt} className="text-purple-500 text-4xl mb-4" />
              <h3 className="font-semibold">Application</h3>
            </div>
          </div>
        </section>
        <footer className="h-auto border-2 p-4 md:p-6 text-center md:text-left">
  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug">
    I am happy to know you <br className="hidden sm:block" />
    that 300+ projects done successfully!
  </h3>
</footer>

        </section>
    )
};

export default About;