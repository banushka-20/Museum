function  Section(){
    const{title, paragraph, imageUrl}=data;
  return(
    <section>
     <div className="Container">
        <h1>{title}</h1>
        <p>{paragraph}</p>
        <button>    More</button>
     </div>
     <div className="image">
      <img src="{imageUr}" alt="image" />
     </div>
    </section>
  )
}
export default Section;