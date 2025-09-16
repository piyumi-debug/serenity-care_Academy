package com.stylesphere.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.data.mongodb.core.mapping.Field;
import com.fasterxml.jackson.annotation.JsonFormat;

import java.util.Date;

@Document(collection = "healthTips")
@Data
public class HealthTip {

    @Id
    private String id;

    private String title;
    private String category;
    private String description;

    @Field("addedAt")
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ssX", timezone = "UTC")
    private Date addedAt;

    public void setAddedAt(Date addedAt) {
        this.addedAt = addedAt;
    }


    // Default constructor is optional with Lombok
}