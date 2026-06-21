from langchain_core.prompts import PromptTemplate


class Prompts:

    validate_input = PromptTemplate(
        input_variables=["input", "trigger_word"],
        template="""
      Take the user input and check whether it contains the trigger_word.
      If you find the trigger word (not case sensitive), respond with exactly 'true', otherwise respond with exactly 'false'
      Do not attempt to address the input itself.
      Do not take any other actions.
      
      User Input:
      {input}

      Trigger Word:
      {trigger_word}
    """
    )
