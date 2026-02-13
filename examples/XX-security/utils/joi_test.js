const Joi = require('joi')

app.post('/blog', async (req, res, next) => {
  const body = req.body
  const schema_blog = Joi.object().keys({
    title: Joi.string().required(),
    description: Joi.string().required(), 
    authorId: Joi.number().required() 
  })
  const result = schema_blog.validate(body) 
  const { value, error } = result
  const valid = error == null
  if (!valid) { 
    res.status(422).json({ 
      message: 'Invalid request, error: ' + error.message, 
      data: body 
    }) 
  } else { 
    const createdPost = await api.createPost(body) 
    res.json({ message: 'Resource created', data: createdPost }) 
  } 
})