import { TagCloud } from 'react-tagcloud'
import {$$} from "../../helpers/translationHelper";


const data = [
    { value: '2015', count: Math.floor(Math.random() * 100) },
    { value: '2016', count: Math.floor(Math.random() * 100) },
    { value: 'Adult Practice', count: Math.floor(Math.random() * 100) },
    { value: 'Child Practice', count: Math.floor(Math.random() * 100) },
    { value: 'Domestic Homicide', count: Math.floor(Math.random() * 100) },
    { value: 'Mental Health', count: Math.floor(Math.random() * 100) },
    { value: 'Review', count: Math.floor(Math.random() * 100) },
]

export const DashboardTagCloud = () => {
    return (
        <div  className="Login card" style={{"width" : "400px", "textAlign": "center", "padding":"20px"}}>
            <h1>  {$$("tag_cloud")}</h1>
            <TagCloud
                minSize={12}
                maxSize={35}
                tags={data}
                onClick={tag => alert(`'${tag.value}' was selected!`)}
            />
        </div>
    )
}
