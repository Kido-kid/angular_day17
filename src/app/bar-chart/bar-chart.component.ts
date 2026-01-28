import { AfterViewInit, Component, ElementRef, inject,  ViewChild, viewChild } from '@angular/core';
import { max, scaleBand, scaleLinear, select} from 'd3';

@Component({
  selector: 'app-bar-chart',
  imports: [],
  templateUrl: './bar-chart.component.html',
  styleUrl: './bar-chart.component.scss'
})
export class BarChartComponent implements AfterViewInit {
  private data = [5,15,25,10];

  @ViewChild('barChart', {static : true}) chartRef!: ElementRef<SVGElement>;

  private el =  inject(ElementRef);

  ngAfterViewInit(): void {
    this.createChart();
    
  }

  updateRandom():void{
    const randomIndex = Math.floor(Math.random() * this.data.length);
    const randomValue = Math.floor(Math.random() * 30) + 5;
    this.data[randomIndex]=randomValue;
    this.updateChart();
  }

  private  createChart(): void{
    const svg = select(this.chartRef.nativeElement);
    const width = +svg.attr('width');
    const height = +svg.attr('height');

    const xScale = scaleBand()
      .domain(this.data.map((_,i) => i.toString()))
      .range([0, width])
      .padding(0.2);

    const yScale = scaleLinear()
      .domain([0, max(this.data)!])
      .range([height, 0]);

    // Draw bars

    svg.selectAll('rect')
      .data(this.data)
      .enter()
      .append('rect')
      .attr('x', (_,i)  => xScale(i.toString())!)
      .attr('y', d => yScale(d))
      .attr('width', xScale.bandwidth())
      .attr('height', d => height-yScale(d))
      .attr('fill', 'steelblue')
      .on('mouseover', function(){
        select(this).attr('fill','orange');
      })
      .on('mouseout', function(){
        select(this).attr('fill','steelblue');
      });
  }
  private updateChart(): void{
    const svg = select(this.chartRef.nativeElement);
    //reads the width attribute from the <svg> tag in your HTML (<svg width="400" height="200">).and convert the string "400" to 400 using + operator
    const width = +svg.attr('width');
    const height = +svg.attr('height');

    const xScale = scaleBand()//categorical
      .domain(this.data.map((_,i)=> i.toString()) )//creates array of string indices
      .range([0, width])//maps domain values across full chart width(from left edge 0 to right edge width)
      .padding(0.2);//spacing btwn bars(20% of bar width)

    const yScale = scaleLinear()//continuous
      .domain([0, max(this.data) ?? 0])//domain:data's range
      .range([height,0]);//positions on the svg(input 0: bottom of chart(height),input max: top of chart(0))

      //update bars dynamically
    const bars = svg.selectAll('rect').data(this.data);

    //update existing
    bars
      // .attr('x',(_,i)=> xScale(i.toString())!)
      .attr('y',d=> yScale(d))
      // .attr('width',xScale.bandwidth())
      .attr('height',d => height - yScale(d));

    //Adding new bars
    bars.enter()
      .append('rect')
      .attr('x', (_,i)  => xScale(i.toString())!)
      .attr('y', d => yScale(d))
      .attr('width', xScale.bandwidth())
      .attr('height', d => height-yScale(d))
      .attr('fill', 'steelblue')
      .on('mouseover', function(){
        select(this).attr('fill','orange');
      })
      .on('mouseout', function(){
        select(this).attr('fill','steelblue');
      });
  }

}
