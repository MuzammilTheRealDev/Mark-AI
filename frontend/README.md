Features implemented so far
-User can login/register and logout
-User sends its prompt to AI
-AI is giving its answer back to user
-Showing AI response in good format using soe libraries
-AI is making 3-4 words title for each chat depending upon first prompt of that chat
-Everything is working on real-time using socket.io
-All the chats which user has created are showing in sidebar
-Clicking on each chat will show those messages which we have done in that chat and also that chat title will show as active in sidebar
-User can create new chat from sidebar and added functionality that if new chat is empty and user is clicking on new chat again and again so it will only create new chat one time

Things to improve:
-Add loading animation while ai is taking time to respond
-USer can only see home page after creating account
-Improve loader which is used while loading chat messages
-Try to add spacing in the formating which we have made using some package on AI response
-There is still one issue that when i enter home page it create a temp chat automatically (which i want) but when i am checking some previous chat message and that time i am clicking on new chat so thatt time it is creating another new chat instead of oing to that new chat which was created when we enter home page
-If I have asked some question on previous old chat so that chat has to show on top in sidebar(I have added a field in db named as lastActivity so we can use it)
-Clicking on each chat will take us to the end where we have last message instead of stating from oldest message ✅
-Add a button which will take us to bottom where we have latest chat
