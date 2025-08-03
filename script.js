
        const inputTextarea = document.getElementById('inputText');
        const correctButton = document.getElementById('correctButton');
        const loadingIndicator = document.getElementById('loadingIndicator');
        const correctedTextContainer = document.getElementById('correctedTextContainer');
        const correctedTextDisplay = document.getElementById('correctedText');
        const errorContainer = document.getElementById('errorContainer');
        const errorMessageDisplay = document.getElementById('errorMessage');

        correctButton.addEventListener('click', async () => {
            const textToCorrect = inputTextarea.value.trim();

            if (!textToCorrect) {
                showError("Please enter some text to correct.");
                return;
            }

          
            correctedTextContainer.classList.add('hidden');
            errorContainer.classList.add('hidden');
            loadingIndicator.classList.remove('hidden'); 

            try {
                
                const prompt = `Correct the grammar and spelling of the following text:\n\n"${textToCorrect}"\n\nProvide only 
                the corrected text.`;

                let chatHistory = [];
                chatHistory.push({ role: "user", parts: [{ text: prompt }] });

                const payload = { contents: chatHistory };
                
                const apiKey = "AIzaSyBX3cwEkz33hyaZJNohl6TJu4REXDXmGkU"; 

                
                 const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

                const response = await fetch(apiUrl, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(`API error: ${errorData.error.message || response.statusText}`);
                }

                const result = await response.json();

                if (result.candidates && result.candidates.length > 0 &&
                    result.candidates[0].content && result.candidates[0].content.parts &&
                    result.candidates[0].content.parts.length > 0) {
                    const corrected = result.candidates[0].content.parts[0].text;
                    correctedTextDisplay.textContent = corrected;
                    correctedTextContainer.classList.remove('hidden'); 
                } else {
                    throw new Error("No corrected text received from the API. Please try again.");
                }

            } catch (error) {
                console.error("Error correcting text:", error);
                showError(`Failed to correct text: ${error.message}`);
            } finally {
                loadingIndicator.classList.add('hidden'); 
            }
        });

        function showError(message) {
            errorMessageDisplay.textContent = message;
            errorContainer.classList.remove('hidden');
        }
   
