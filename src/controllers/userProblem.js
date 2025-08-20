const {getLanguageById , submitBatch} = require('../utils/problemUtility');

const createProblem = async(req , res)=>{

    try{

        const {
        title,description,difficulty,tags,visibleTestCases,hiddenTestCases,
        startCode, referenceSolution,problemCreator
        } = req.body;

        // Check the reference solution provided by Admin is correct or not
        // By matching the code o/p to the visibleTestCase o/p
        for(const {language , completeCode} of referenceSolution){


            // source_code
            // language_id
            // stdin
            // expected_output

            const languageId = getLanguageById(language);

            // I am creating  a batch submission
            const submissions = visibleTestCases.map(({input , output})=>{
                return {
                language_id:languageId,
                source_code:completeCode,
                stdin:input,
                expected_output:output
                }
            })


            // now i give this to judge0
            const submitResult = await submitBatch(submissions);  // it gives us a batch of tokens





        }

    }
    catch(err){



    }









}